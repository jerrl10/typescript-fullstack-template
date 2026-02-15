import axios from "axios";
import https from "https";
import crypto from "crypto";
import config from "@/config";

interface PendingOrder {
  orderRef: string;
  qrStartSecret: string;
  qrStartToken: string;
  startTime: number;
}

interface BankIdResponse {
  orderRef: string;
  authCode: string;
  status: string;
  hintCode: string;
  user?: {
    ssn: string;
    name: string;
  };
  device?: {
    ip: string;
  };
}

const baseUrl = "https://appapi2.bankid.com/rp/v6.0";

const pfx = Buffer.from(config.BANKID_PFX, "base64");
const pem = Buffer.from(config.BANKID_PEM, "base64");

https.globalAgent.options.rejectUnauthorized = false;

const agent = new https.Agent({
  pfx: pfx,
  ca: pem,
  passphrase: config.BANKID_PASSPHRASE,
  rejectUnauthorized: false
});

const cache: Record<string, PendingOrder> = {};

setInterval(() => {
  for (const key in cache) {
    if (getSecondsSince(cache[key].startTime) > 3600)
      delete cache[key];
  }
}, 60000);

const getUnixTime = () => Math.floor(Date.now() / 1000);
const getSecondsSince = (timestamp: number) => getUnixTime() - timestamp;

function getAuthCode(orderRef: string) {
  const order = cache[orderRef];
  if (!order) {
    throw Error("Pending order not found.");
  }
  const hash = crypto
    .createHmac("sha256", order.qrStartSecret)
    .update(getSecondsSince(order.startTime).toString())
    .digest("hex");
  return `bankid`
    + `.${order.qrStartToken}`
    + `.${getSecondsSince(order.startTime)}`
    + `.${hash}`;
}

export async function auth(endUserIp?: string) {
  if (endUserIp) {
    endUserIp = endUserIp.replace("::ffff:", "");
  }
  const res = await axios({
    httpsAgent: agent,
    method: "POST",
    url: `${baseUrl}/auth`,
    data: {
      endUserIp
    }
  });

  const {
    orderRef,
    qrStartSecret,
    qrStartToken
  } = res.data;

  // Keep track of pending orders between requests.
  cache[orderRef] = {
    orderRef,
    qrStartSecret,
    qrStartToken,
    startTime: getUnixTime()
  } as PendingOrder;

  return {
    orderRef: orderRef,
    authCode: getAuthCode(orderRef),
    status: "pending",
    hintCode: "outstandingTransaction"
  } as BankIdResponse;
}

export async function collect(orderRef: string) {
  const res = await axios({
    httpsAgent: agent,
    method: "POST",
    url: `${baseUrl}/collect`,
    data: {
      orderRef
    }
  });

  const {
    completionData,
    status,
    hintCode
  } = res.data;

  const user = completionData && {
    ssn: completionData.user.personalNumber,
    name: completionData.user.name
  };
  const device = completionData && {
    ip: completionData.device.ipAddress
  };

  return {
    orderRef: orderRef,
    authCode: getAuthCode(orderRef),
    status: status,
    hintCode: hintCode,
    user: user,
    device: device
  } as BankIdResponse;
}

export async function cancel(orderRef: string) {
  try {
    const res = await axios({
      httpsAgent: agent,
      method: "POST",
      url: `${baseUrl}/cancel`,
      data: {
        orderRef
      }
    });
    return res.data != null;
  } catch {
    return false;
  }
}

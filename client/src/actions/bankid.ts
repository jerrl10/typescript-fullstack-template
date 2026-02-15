import axios from "axios";

export interface BankIdAuthResponse {
  authCode: string;
  orderRef: string;
  status: "pending" | "complete" | "failed";
  hintCode: string;
  user?: any;
  device?: any;
}

export async function bankIdAuth(orderRef?: string, abortController?: AbortController) {
  return await axios({
    signal: abortController?.signal,
    method: "POST",
    url: "/api/v1/bankid",
    data: {
      orderRef
    }
  })
  .then(res => {
    return res.data as BankIdAuthResponse;
  });
}

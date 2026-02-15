import _ from "lodash";
import { customAlphabet }  from "nanoid";
import bcrypt from "bcryptjs";
import * as db from "@/data/db";
import { sessions } from "@/repositories";

function createToken(length = 32) {
  return customAlphabet("0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", length)();
}

async function verify(email: string, password: string) {
  const user = await db.querySingle({
    sql: `
    SELECT *
    FROM user
    WHERE enabled
      AND email = :email
    LIMIT 1
    `,
    values: {
      email
    }
  });
  if (user?.password != null && await bcrypt.compare(password, user.password)) {
    return user;
  }
  return null;
}

async function verifyOrderRef(orderRef: string) {
  return await db.querySingle({
    sql: `
    SELECT user.*
    FROM bankid
    JOIN user ON user.id = bankid.userId
    WHERE bankid.token = :orderRef
      AND bankid.createdAt >= DATE_SUB(NOW(), INTERVAL 10 SECOND)
      AND user.enabled
    LIMIT 1
    `,
    values: {
      orderRef
    }
  });
}

async function verifyToken(token: string) {
  return await db.querySingle({
    sql: `
    SELECT user.*
    FROM session
    JOIN user ON user.id = session.userId
    WHERE session.enabled
      AND session.token = :token
      AND user.enabled
    LIMIT 1
    `,
    values: {
      token
    }
  });
}

export async function login(email: string, password: string) {
  if (!email)    return null;
  if (!password) return null;

  const user = await verify(email, password);

  if (!user) {
    return null;
  }

  const token = createToken();

  await sessions.insert({
    token: token,
    userId: user.id
  });

  return {
    token: token,
    user: _.omit(user, "password")
  };
}

export async function loginWithBankId(orderRef: string) {
  if (!orderRef) return null;

  const user = await verifyOrderRef(orderRef);

  if (!user) {
    return null;
  }

  const token = createToken();

  await sessions.insert({
    token: token,
    userId: user.id
  });

  return {
    token: token,
    user: _.omit(user, "password")
  };
}

export async function loginWithToken(token: string) {
  if (!token) return null;

  const user = await verifyToken(token);

  if (!user) {
    return null;
  }

  const _token = createToken();

  await sessions.insert({
    token: _token,
    userId: user.id
  });

  return {
    token: _token,
    user: _.omit(user, "password")
  };
}

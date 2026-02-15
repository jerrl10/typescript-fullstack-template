import _ from "lodash";
import * as db from "@/data/db";
import * as cache from "./cache";

export async function get(token: string) {
  return await cache.get(`session:${token}`, async () => {
    const user = await db.querySingle({
      sql: `
      SELECT user.*
      FROM session
      LEFT JOIN user ON user.id = session.userId
      WHERE user.enabled
        AND session.enabled
        AND session.token = :token
      LIMIT 1
      `,
      values: {
        token
      }
    })
    .then(row => {
      return _.omit(row, ["password"]);
    });
    if (user) {
      // Refresh session without blocking.
      touch(token);
    }
    return user;
  }, 2000);
}

export async function touch(token: string) {
  return await db.exec({
    sql: `
    UPDATE session
    SET updatedAt = now()
    WHERE enabled
      AND token = :token
    `,
    values: {
      token
    }
  });
}

export async function disable(token: string) {
  return await db.exec({
    sql: `
    UPDATE session
    SET enabled = false
    WHERE enabled
      AND token = :token
    `,
    values: {
      token
    }
  });
}

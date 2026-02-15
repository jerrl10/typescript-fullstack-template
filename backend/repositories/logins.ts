import * as db from "@/data/db";

export async function getById(id: number) {
  return await getAll({ id }).then(rows => rows[0]);
}

export async function getAll(filter: any = null) {
  return await db.query({
    sql: `
    SELECT *
    FROM login
    WHERE 1
    ${db.where({
      id: "id"
    }, filter)}
    `,
    values: {
      ...filter
    }
  });
}

export async function insert(row: any) {
  if (row.ip === "::1" || row.ip === "::ffff:127.0.0.1") {
    row.ip = "127.0.0.1";
  }
  return await db.querySingle({
    sql: `
    INSERT INTO login (
      "success",
      "textInput",
      "ip",
      "userAgent",
      "userId"
    ) VALUES (
      :success,
      :textInput,
      :ip,
      :userAgent,
      :userId
    )
    RETURNING *
    `,
    values: {
      ...row
    }
  });
}
export async function update(row: any) {}
export async function removeById(id: number) {}

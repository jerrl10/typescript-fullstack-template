import * as db from "@/data/db";

export async function getById(id: number) {
  return await getAll({ id }).then(rows => rows[0]);
}

export async function getAll(filter: any = null) {
  return await db.query({
    sql: `
    SELECT *
    FROM bankid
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
  return await db.querySingle({
    sql: `
    INSERT INTO bankid (
      "token",
      "ssn",
      "name",
      "ip",
      "userId"
    ) VALUES (
      :token,
      :ssn,
      :name,
      :ip,
      :userId
    )
    RETURNING *
    `,
    values: {
      ...row
    }
  })
  .then(res => {
    return res;
  });
}

export async function update(row: any) {}
export async function removeById(id: number) {}

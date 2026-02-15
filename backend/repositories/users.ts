import _ from "lodash";
import * as db from "@/data/db";

export async function getById(id: number) {
  return await getAll({ id }).then(rows => rows[0]);
}

export async function getBy(key: "name" | "ssn" | "email", value: string) {
  return await getAll({ [key]: value }).then(rows => rows[0]);
}

export async function getAll(filter: any = null) {
  return await db.query({
    sql: `
    SELECT *
    FROM "user"
    WHERE enabled
    ${db.where({
      id: "id",
      ssn: "ssn",
      email: "email",
      name: "name"
    }, filter)}
    `,
    values: {
      ...filter
    }
  })
  .then(rows => {
    return rows.map(row => _.omit(row, "password"));
  });
}

export async function insert(row: any) {
  return await db.querySingle({
    sql: `
    INSERT INTO "user" (
      "name",
      "ssn",
      "email",
      "password"
    )
    VALUES (
      :name,
      :ssn,
      :email,
      :password
    )
    RETURNING *
    `,
    values: {
      ...row
    }
  })
  .then(user => {
    return user ? _.omit(user, "password") : user;
  });
}

export async function update(row: any) {
  return await db.exec({
    sql: `
    UPDATE user
    SET ${db.update({
      onboarding: "onboarding"
    }, row)}
    WHERE id = :id
    `,
    values: {
      ...row
    }
  })
  .then(success => {
    if (success) {
      return getById(row.id);
    }
  });
}

export async function removeById(id: number) {}

export async function enable(id: number) {
  return await db.exec({
    sql: `
    UPDATE "user" SET enabled = 1
    WHERE id = :id
    `,
    values: {
      id
    }
  });
}

export async function disable(id: number) {
  return await db.exec({
    sql: `
    UPDATE "user" SET enabled = 0
    WHERE id = :id
    `,
    values: {
      id
    }
  });
}

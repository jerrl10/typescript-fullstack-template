import * as db from "@/data/db";

export async function getById(id: number) {
  return await getAll({ id }).then(rows => rows[0]);
}

export async function getAll(filter: any = null) {
  return await db.query({
    sql: `
    SELECT *
    FROM orderItem
    WHERE enabled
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
    INSERT INTO orderItem (
      "sku",
      "name",
      "price",
      "regularPrice",
      "qty",
      "productId",
      "orderId"
    ) VALUES (
      :sku,
      :name,
      :price,
      :regularPrice,
      :qty,
      :productId,
      :orderId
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

import * as db from "@/data/db";

export async function getById(id: number) {
  return await getAll({ id }).then(rows => rows[0]);
}

export async function getAll(filter: any = null) {
  const values = {
    ...filter
  };
  const baseQuery = `
  SELECT *
  FROM "order"
  WHERE enabled
  ${db.where({
    id: "id"
  }, values)}
  `;

  const queries = [
    db.query({
      sql: baseQuery,
      values
    }),
    db.query({
      sql: `
      SELECT orderItem.*
      FROM (${baseQuery}) as orders
      INNER JOIN "orderItem"
        ON orderItem.orderId = orders.id
      `,
      values
    })
  ];

  const orders: any = {};

  (await queries[0]).forEach(row => {
    orders[row.id] = {
      ...row,
      orderItems: [] 
    };
  });

  (await queries[1]).forEach(row => {
    orders[row.orderId].orderItems.push(row);
  });

  return Object.values(orders);
}

export async function insert(row: any) {
  return await db.querySingle({
    sql: `
    INSERT INTO "order" (
      "orderStatus",
      "name",
      "email",
      "phone",
      "address",
      "postalCode",
      "city",
      "userId"
    ) VALUES (
      'PENDING',
      :name,
      :email,
      :phone,
      :address,
      :postalCode,
      :city,
      :userId
    )
    RETURNING *
    `,
    values: {
      ...row
    }
  });
}

export async function update(row: any) {
  return await db.exec({
    sql: `
    UPDATE "order"
    SET ${db.update({
      orderStatus: "orderStatus"
    }, row)}
    WHERE id = :id
    `,
    values: {
      ...row
    }
  });
}

export async function removeById(id: number) {}

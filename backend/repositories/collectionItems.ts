import * as db from "@/data/db";
import * as ws from "@/ws";

export async function getById(id: number) {
  return await getAll({ id }).then(rows => rows[0]);
}

export async function getAll(filter: any = null) {
  return await db.query({
    sql: `
    SELECT *
    FROM collectionItem
    WHERE enabled
    ${db.where({
      id: "id",
      collectionId: "collectionId"
    }, filter)}
    ORDER BY collectionItem.createdAt DESC
    `,
    values: {
      ...filter
    }
  });
}

export async function insert(row: any) {
  return await db.querySingle({
    sql: `
    INSERT INTO collectionItem (
      "identifier",
      "qty",
      "collectionId"
    )
    VALUES (
      :identifier,
      :qty,
      :collectionId
    )
    RETURNING *
    `,
    values: {
      ...row
    }
  })
  .then(row => {
    if (row) {
      ws.broadcast({
        action: "INSERT",
        entity: "collection:item",
        data: row
      });
    }
    return row;
  })
}

export async function update(row: any) {
  return await db.exec({
    sql: `
    UPDATE collectionItem
    SET ${db.update({
      qty: "qty"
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
  })
  .then(row => {
    if (row) {
      ws.broadcast({
        action: "UPDATE",
        entity: "collection:item",
        data: row
      });
    }
    return row;
  });
}

export async function removeById(id: number) {
  const entity = await getById(id);
  if (!entity) {
    return false;
  }
  return await db.exec({
    sql: `
    DELETE FROM collectionItem
    WHERE id = :id
    `,
    values: {
      id
    }
  })
  .then(success => {
      if (success) {
        ws.broadcast({
          action: "DELETE",
          entity: "collection:item",
          data: entity
        });
      }
      return success;
    });
}

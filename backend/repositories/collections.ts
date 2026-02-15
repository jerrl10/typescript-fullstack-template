import * as db from "@/data/db";
import * as ws from "@/ws";

export async function getById(id: number) {
  return await getAll({ id }).then(rows => rows[0]);
}

export async function getAll(filter: any = null) {
  return await db.query({
    sql: `
    SELECT
      collection.*,
      (SELECT COUNT(*) FROM collectionItem WHERE collectionId = collection.id) AS itemCount
    FROM collection
    WHERE enabled
    ${db.where({
      id: "id",
      userId: "userId"
    }, filter)}
    ORDER BY collection.createdAt DESC
    `,
    values: {
      ...filter
    }
  });
}

export async function insert(row: any) {
  return await db.querySingle({
    sql: `
    INSERT INTO collection (
      "title",
      "description",
      "userId"
    )
    VALUES (
      :title,
      :description,
      :userId
    )
    RETURNING *
    `,
    values: {
      ...row
    }
  })
  .then(row => {
    if (row) {
      return getById(row.id);
    }
  })
  .then(row => {
    if (row) {
      ws.broadcast({
        action: "INSERT",
        entity: "collection",
        data: row
      });
    }
    return row;
  });
}

export async function update(row: any) {
  return await db.exec({
    sql: `
    UPDATE collection
    SET ${db.update({
      title: "title",
      description: "description",
      type: "type"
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
        entity: "collection",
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
    UPDATE collection SET enabled = 0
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
        entity: "collection",
        data: {
          ...entity,
          enabled: false
        }
      });
    }
    return success;
  });
}

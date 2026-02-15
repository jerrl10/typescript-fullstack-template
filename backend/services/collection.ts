import * as db from "@/data/db";

export async function isCollectionLimitReached(userId: number) {
  const result = await db.querySingle({
    sql: `
    SELECT COUNT(*) as count
    FROM collection
    WHERE enabled
      AND userId = :userId
    `,
    values: {
      userId
    }
  });
  return result.count >= 10;
}

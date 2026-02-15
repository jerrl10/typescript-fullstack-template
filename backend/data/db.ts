import mysql, { Pool, QueryOptions, TypeCastField, TypeCastNext } from "mysql2/promise";
import config from "@/config";
import { tryParseJson } from "@/helpers";
import { migrate } from "./migrate";

type QueryArgs = QueryOptions | string;

let pool: Pool;
let init: Promise<void>;

const {
  DB_HOST, DB_PORT,
  DB_USER, DB_PASSWORD,
  DB_NAME
} = config;

export const allowQueries = (() => {
  let resolve: () => void;
  init = new Promise((res) => resolve = res);
  return () => {
    resolve();
  };
})();

export async function connect() {
  pool = mysql.createPool({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    namedPlaceholders: true,
    multipleStatements: true,
    dateStrings: true,
    enableKeepAlive: true,
    typeCast
  });
  await migrate().then(() => allowQueries());
  return await getDbTime();
}

function typeCast(field: TypeCastField, next: TypeCastNext) {
  switch (field.type) {
    case "BIT":
      return !!field.buffer()?.[0];
    case "BLOB":
      const value = field.string();
      return value != null
        ? tryParseJson(value) ?? value
        : null;
  }
  return next();
}

export async function query<T = any>(args: QueryArgs, force = false) {
  if (!force) {
    // Prevent queries until migrations
    // have run successfully.
    await init;
  }
  const [rows] = await pool!.query(
    typeof args === "string" ? { sql: args } : args
  );
  return rows as T[];
}

export async function querySingle<T = any>(args: QueryArgs, force = false) {
  return (await query<T>(args, force))?.[0];
}

export async function exec(args: QueryArgs) {
  return await query(args).then(res => !!(res as any)?.affectedRows);
}

export async function getDbTime() {
  return await query<string>({
    rowsAsArray: true,
    sql: "SELECT now() AS time"
  }).then(rows => {
    return rows.pop()?.[0];
  });
}

export function where(obj: any, data: any) {
  if (!data) {
    return "";
  }
  function name(key: string) {
    return obj[key].split(".").map((chunk: string) => `"${chunk}"`).join(".");
  }
  return Object.keys(obj)
    .filter(key => key in data)
    .map(key => `AND ${name(key)} = :${key}`)
    .join("\n");
}

export function update(obj: any, data: any) {
  if (!data) {
    return "";
  }
  return Object.keys(obj)
    .filter(key => key in data)
    .map(key =>
      typeof data[key] == "string"
        ? `${obj[key]} = NULLIF(:${key}, '')`
        : `${obj[key]} = :${key}`)
    .join(",\n");
}

export async function close() {
  if (pool) {
    await pool.end();
  }
}

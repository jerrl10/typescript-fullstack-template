import { readFile } from "fs/promises";
import { glob } from "fast-glob";
import { basename } from "path";
import * as db from "./db";

export async function migrate() {
  const files = await glob([
    "migrations/*.sql",
    "../../data/migrations/*.sql"
  ], {
    absolute: true,
    cwd: __dirname
  });

  for (const file of files) {
    const name = basename(file);
    console.log(`Run migration: ${name}`);
    try {
      await db.query(await readFile(file, "utf-8"), true);
    } catch (e) {
      if (name != "000-temp.sql") {
        console.error(e);
        console.error(`"${name}" failed.`);
        break;
      }
    }
  }
}

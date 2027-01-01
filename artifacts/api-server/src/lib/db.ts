import { pool } from "@workspace/db";
import { sql, type SQL } from "drizzle-orm";
import { PgDialect } from "drizzle-orm/pg-core";
import pg from "pg";

// Calendar dates stay YYYY-MM-DD strings; numerics and counts become numbers.
pg.types.setTypeParser(1082, (v) => v);
pg.types.setTypeParser(1700, (v) => Number(v));
pg.types.setTypeParser(20, (v) => Number(v));

export { sql, type SQL };
const dialect = new PgDialect();
export type Conn = Pick<pg.PoolClient, "query">;

/* eslint-disable @typescript-eslint/no-explicit-any */
export async function all<T = any>(query: SQL, c: Conn = pool): Promise<T[]> {
  const q = dialect.sqlToQuery(query);
  return (await c.query(q.sql, q.params as unknown[])).rows as T[];
}
export async function one<T = any>(query: SQL, c: Conn = pool): Promise<T | undefined> {
  return (await all<T>(query, c))[0];
}
export async function tx<T>(fn: (c: Conn) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const out = await fn(client);
    await client.query("COMMIT");
    return out;
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
}
/** Business dates are interpreted in Jordan. */
export const TODAY = sql`(now() AT TIME ZONE 'Asia/Amman')::date`;

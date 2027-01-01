import path from "node:path";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pg from "pg";

/** Applies the versioned SQL migrations. Safe to run repeatedly and concurrently. */
export async function runMigrations(connectionString: string, migrationsFolder: string) {
  const client = new pg.Client({ connectionString });
  await client.connect();
  try {
    await client.query("SELECT pg_advisory_lock(hashtext('masar_migrations'))");
    await migrate(drizzle(client), { migrationsFolder: path.resolve(migrationsFolder) });
  } finally {
    await client.end();
  }
}

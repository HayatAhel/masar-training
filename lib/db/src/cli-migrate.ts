import { runMigrations } from "./migrate";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL must be set");
await runMigrations(url, new URL("../migrations", import.meta.url).pathname);
process.stdout.write("Migrations applied\n");

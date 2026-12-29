import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Add it to .env.local and restart Next.js.");
}

const globalForPg = globalThis;

const pool =
  globalForPg.__pgPool ??
  new Pool({
    connectionString,
    // Uncomment if connecting to a hosted Postgres requiring SSL:
    // ssl: { rejectUnauthorized: false },
  });

if (process.env.NODE_ENV !== "production") {
  globalForPg.__pgPool = pool;
}

export default pool;
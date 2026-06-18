import { Pool } from 'pg';
import type { Logger } from 'pino';

export function createDatabasePool(connectionString: string, logger: Logger): Pool {
  const pool = new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });
  pool.on('error', (error) => logger.error({ err: error }, 'Unexpected PostgreSQL pool error'));
  return pool;
}

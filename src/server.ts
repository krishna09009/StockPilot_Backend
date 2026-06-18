import 'dotenv/config';
import { createApp } from './app.js';
import { createDatabasePool } from './config/database.js';
import { loadEnv } from './config/env.js';
import { createLogger } from './config/logger.js';
import { createContainer } from './container.js';
import { createShutdownHandler } from './shutdown.js';

function start(): void {
  const env = loadEnv();
  const logger = createLogger(env);
  const pool = createDatabasePool(env.DATABASE_URL, logger);
  const app = createApp(env, logger, createContainer(pool));
  const server = app.listen(env.PORT, () => {
    logger.info({ port: env.PORT, environment: env.NODE_ENV }, 'API server started');
  });

  server.on('error', (error) => logger.fatal({ err: error }, 'HTTP server error'));
  const shutdown = createShutdownHandler({ server, pool, logger, timeoutMs: env.SHUTDOWN_TIMEOUT_MS });
  process.once('SIGTERM', () => void shutdown('SIGTERM'));
  process.once('SIGINT', () => void shutdown('SIGINT'));
}

try {
  start();
} catch (error) {
  // Logging configuration itself requires valid environment variables.
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}

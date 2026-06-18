import type { Server } from 'node:http';
import type { Pool } from 'pg';
import type { Logger } from 'pino';

export interface ShutdownDependencies {
  server: Server;
  pool: Pool;
  logger: Logger;
  timeoutMs: number;
}

export function createShutdownHandler({ server, pool, logger, timeoutMs }: ShutdownDependencies) {
  let shuttingDown = false;

  return async (signal: NodeJS.Signals): Promise<void> => {
    if (shuttingDown) return;
    shuttingDown = true;
    logger.info({ signal }, 'Graceful shutdown started');

    const timeout = setTimeout(() => {
      logger.error({ timeoutMs }, 'Graceful shutdown timed out; forcing HTTP connections closed');
      server.closeAllConnections();
    }, timeoutMs);
    timeout.unref();

    try {
      await new Promise<void>((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
      });
      await pool.end();
      logger.info('HTTP server and database pool closed');
    } catch (error) {
      logger.error({ err: error }, 'Error during graceful shutdown');
      process.exitCode = 1;
    } finally {
      clearTimeout(timeout);
    }
  };
}

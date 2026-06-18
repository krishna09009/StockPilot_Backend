import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import type { Logger } from 'pino';
import type { Env } from './config/env.js';
import type { Container } from './container.js';
import { errorHandler } from './middleware/error-handler.js';
import { notFoundHandler } from './middleware/not-found.js';
import { requestLogger } from './middleware/request-logger.js';
import { createV1Router } from './route/v1.routes.js';

export type AppConfig = Pick<Env, 'CORS_ORIGINS' | 'JSON_BODY_LIMIT'>;

export function createApp(config: AppConfig, logger: Logger, container: Container): Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(requestLogger(logger));
  app.use(helmet());
  app.use(cors({
    origin: config.CORS_ORIGINS,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-Id'],
  }));
  app.use(express.json({ limit: config.JSON_BODY_LIMIT }));
  app.use('/api/v1', createV1Router(container));
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}

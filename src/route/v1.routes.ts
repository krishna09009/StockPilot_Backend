import { Router } from 'express';
import type { HealthController } from '../controller/health.controller.js';
import { createHealthRouter } from './health.routes.js';

export interface V1RouteDependencies {
  healthController: HealthController;
}

export function createV1Router(dependencies: V1RouteDependencies): Router {
  const router = Router();
  router.use('/health', createHealthRouter(dependencies.healthController));
  return router;
}

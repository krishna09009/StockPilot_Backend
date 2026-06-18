import { Router } from 'express';
import type { HealthController } from '../controller/health.controller.js';

export function createHealthRouter(controller: HealthController): Router {
  const router = Router();
  router.get('/', controller.getStatus);
  return router;
}

import type { Pool } from 'pg';
import { HealthController } from './controller/health.controller.js';
import { PostgresHealthRepository } from './repository/health.repository.js';
import { HealthService } from './service/health.service.js';

export interface Container {
  healthController: HealthController;
}

export function createContainer(pool: Pool): Container {
  const repository = new PostgresHealthRepository(pool);
  const service = new HealthService(repository);
  return { healthController: new HealthController(service) };
}

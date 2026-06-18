import type { RequestHandler } from 'express';
import type { HealthService } from '../service/health.service.js';

export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  readonly getStatus: RequestHandler = async (_request, response) => {
    const status = await this.healthService.getStatus();
    response.status(200).json({ data: status });
  };
}

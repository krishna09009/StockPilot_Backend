import type { HealthRepository } from '../repository/health.repository.js';

export interface HealthStatus {
  status: 'ok';
  database: 'connected';
}

export class HealthService {
  constructor(private readonly healthRepository: HealthRepository) {}

  async getStatus(): Promise<HealthStatus> {
    await this.healthRepository.checkDatabase();
    return { status: 'ok', database: 'connected' };
  }
}

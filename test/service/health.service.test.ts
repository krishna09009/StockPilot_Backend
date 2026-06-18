import type { HealthRepository } from '../../src/repository/health.repository.js';
import { HealthService } from '../../src/service/health.service.js';

describe('HealthService', () => {
  it('returns healthy status after the repository succeeds', async () => {
    const repository: jest.Mocked<HealthRepository> = {
      checkDatabase: jest.fn().mockResolvedValue(undefined),
    };
    const service = new HealthService(repository);

    await expect(service.getStatus()).resolves.toEqual({
      status: 'ok',
      database: 'connected',
    });
    expect(repository.checkDatabase).toHaveBeenCalledTimes(1);
  });

  it('propagates repository failures', async () => {
    const repository: jest.Mocked<HealthRepository> = {
      checkDatabase: jest.fn().mockRejectedValue(new Error('database unavailable')),
    };
    const service = new HealthService(repository);

    await expect(service.getStatus()).rejects.toThrow('database unavailable');
  });
});

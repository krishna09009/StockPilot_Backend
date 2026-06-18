import type { NextFunction, Request, Response } from 'express';
import { HealthController } from '../../src/controller/health.controller.js';
import type { HealthService } from '../../src/service/health.service.js';

describe('HealthController', () => {
  it('returns service status with HTTP 200', async () => {
    const status = { status: 'ok' as const, database: 'connected' as const };
    const service = {
      getStatus: jest.fn().mockResolvedValue(status),
    } as unknown as HealthService;
    const response = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    } as unknown as Response;
    const controller = new HealthController(service);

    await controller.getStatus({} as Request, response, jest.fn() as NextFunction);

    expect(service.getStatus).toHaveBeenCalledTimes(1);
    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.json).toHaveBeenCalledWith({ data: status });
  });
});

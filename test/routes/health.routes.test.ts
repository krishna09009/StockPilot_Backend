import express, { type RequestHandler } from 'express';
import request from 'supertest';
import type { HealthController } from '../../src/controller/health.controller.js';
import { createHealthRouter } from '../../src/route/health.routes.js';

describe('health routes', () => {
  it('maps GET / to the injected controller', async () => {
    const getStatus = jest.fn((_request, response) => {
      response.status(200).json({ data: { status: 'ok', database: 'connected' } });
    }) as RequestHandler;
    const controller = { getStatus } as HealthController;
    const app = express();
    app.use('/health', createHealthRouter(controller));

    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body.data.status).toBe('ok');
    expect(getStatus).toHaveBeenCalledTimes(1);
  });
});

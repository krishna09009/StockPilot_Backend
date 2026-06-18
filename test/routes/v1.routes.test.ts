import express, { type RequestHandler } from 'express';
import request from 'supertest';
import type { HealthController } from '../../src/controller/health.controller.js';
import { createV1Router } from '../../src/route/v1.routes.js';

describe('v1 routes', () => {
  it('mounts health routes below the versioned API path', async () => {
    const getStatus = ((_request, response) => {
      response.status(200).json({ data: { status: 'ok' } });
    }) as RequestHandler;
    const app = express();
    app.use('/api/v1', createV1Router({ healthController: { getStatus } as HealthController }));

    const response = await request(app).get('/api/v1/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: { status: 'ok' } });
  });
});

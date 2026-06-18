import { randomUUID } from 'node:crypto';
import type { RequestHandler } from 'express';
import type { Logger } from 'pino';
import pinoHttp from 'pino-http';

export function requestLogger(logger: Logger): RequestHandler {
  return pinoHttp({
    logger,
    genReqId(request, response) {
      const suppliedId = request.headers['x-request-id'];
      const requestId = typeof suppliedId === 'string' && suppliedId.trim() ? suppliedId : randomUUID();
      response.setHeader('x-request-id', requestId);
      return requestId;
    },
    customSuccessObject(request, _response, value) {
      return { ...value, requestId: String(request.id), durationMs: value.responseTime };
    },
    customErrorObject(request, _response, error, value) {
      return { ...value, requestId: String(request.id), durationMs: value.responseTime, err: error };
    },
  });
}

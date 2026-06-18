import type { ErrorRequestHandler } from 'express';
import { AppError } from '../errors/app-error.js';

export interface ErrorResponse {
  error: {
    code: string;
    message: string;
    requestId: string;
    details?: unknown;
  };
}

export const errorHandler: ErrorRequestHandler = (error: unknown, request, response, _next) => {
  const knownError = error instanceof AppError;
  const statusCode = knownError ? error.statusCode : 500;
  const body: ErrorResponse = {
    error: {
      code: knownError ? error.code : 'INTERNAL_SERVER_ERROR',
      message: knownError ? error.message : 'An unexpected error occurred',
      requestId: String(request.id),
      ...(knownError && error.details !== undefined ? { details: error.details } : {}),
    },
  };

  request.log[statusCode >= 500 ? 'error' : 'warn']({ err: error, statusCode }, body.error.message);
  response.status(statusCode).json(body);
};

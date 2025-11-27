import type { NextFunction, Request, Response } from 'express';
import { logger } from './logger';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly details?: unknown;

  constructor(message: string, statusCode = 500, details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }

  static from(error: unknown, message?: string, statusCode = 500): AppError {
    if (error instanceof AppError) {
      return error;
    }
    const fallback = new AppError(message || 'Unexpected error', statusCode);
    return fallback;
  }
}

export const notFoundHandler = (_req: Request, _res: Response, next: NextFunction) => {
  next(new AppError('Resource not found', 404));
};

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const appError = AppError.from(err, err.message);
  if (appError.statusCode >= 500) {
    logger.error('Unhandled error', { message: appError.message, stack: appError.stack });
  } else {
    logger.warn('Handled error', { message: appError.message });
  }

  res.status(appError.statusCode).json({
    error: appError.message,
  });
};

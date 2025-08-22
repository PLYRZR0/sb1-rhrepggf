import { DatabaseError } from '../database/errors';

export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function handleError(error: unknown): string {
  if (error instanceof DatabaseError) {
    return `Database error: ${error.message}`;
  }
  if (error instanceof AppError) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred';
}

export function createError(message: string, code: string = 'UNKNOWN_ERROR'): AppError {
  return new AppError(message, code);
}
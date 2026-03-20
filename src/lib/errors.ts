export class AppError extends Error {
  code?: string;
  details?: unknown;

  constructor(message: string, options?: { code?: string; details?: unknown }) {
    super(message);
    this.name = 'AppError';
    this.code = options?.code;
    this.details = options?.details;
  }
}

export function toAppError(error: unknown, fallbackMessage = 'Unexpected error'): AppError {
  if (error instanceof AppError) return error;

  if (typeof error === 'object' && error !== null) {
    const e = error as { message?: string; code?: string; details?: unknown };
    return new AppError(e.message ?? fallbackMessage, {
      code: e.code,
      details: e.details,
    });
  }

  return new AppError(fallbackMessage, { details: error });
}

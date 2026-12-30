import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { env } from "../lib/env.js";

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(statusCode: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

interface ErrorResponseBody {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof ZodError) {
    const firstIssue = err.issues[0];
    const body: ErrorResponseBody = {
      error: {
        code: "VALIDATION_ERROR",
        message: firstIssue?.message || "Please check the form fields and try again",
        details: err.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
    };
    res.status(400).json(body);
    return;
  }

  if (err instanceof AppError) {
    const body: ErrorResponseBody = {
      error: {
        code: err.code,
        message: err.message,
        ...(err.details !== undefined ? { details: err.details } : {}),
      },
    };
    res.status(err.statusCode).json(body);
    return;
  }

  const isProduction = env.NODE_ENV === "production";
  if (!isProduction) {
    console.error("Unhandled error:", err);
  }

  const message =
    !isProduction && err instanceof Error ? err.message : "An unexpected error occurred";

  const body: ErrorResponseBody = {
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message,
    },
  };
  res.status(500).json(body);
}

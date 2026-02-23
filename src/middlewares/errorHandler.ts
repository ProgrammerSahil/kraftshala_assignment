import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors";

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      message: error.message,
      details: error.details ?? null,
    });
    return;
  }

  console.error("Unexpected error", error);

  res.status(500).json({
    message: "Something went wrong. Please try again later.",
  });
}


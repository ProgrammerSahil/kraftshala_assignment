import { ValidationError } from "../../../utils/errors";

export interface CreateMeetingDto {
  userId: number;
  title: string;
  description?: string | null;
  startTime: Date;
  endTime: Date;
}

export function validateCreateMeetingDto(payload: unknown): CreateMeetingDto {
  if (!payload || typeof payload !== "object") {
    throw new ValidationError("Request body must be an object.");
  }

  const { userId, title, description, startTime, endTime } =
    payload as Record<string, unknown>;

  if (typeof userId !== "number") {
    throw new ValidationError("`userId` (number) is required.");
  }

  if (typeof title !== "string" || !title.trim()) {
    throw new ValidationError("`title` is required.");
  }

  const start = new Date(startTime as string);
  const end = new Date(endTime as string);

  if (Number.isNaN(start.getTime())) {
    throw new ValidationError("`startTime` must be a valid date.");
  }

  if (Number.isNaN(end.getTime())) {
    throw new ValidationError("`endTime` must be a valid date.");
  }

  if (start >= end) {
    throw new ValidationError("`startTime` must be before `endTime`.");
  }

  return {
    userId,
    title: title.trim(),
    description:
      typeof description === "string" ? description : null,
    startTime: start,
    endTime: end,
  };
}


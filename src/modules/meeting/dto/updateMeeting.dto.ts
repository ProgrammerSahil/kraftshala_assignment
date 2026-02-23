import { ValidationError } from "../../../utils/errors";

export interface UpdateMeetingDto {
  title?: string;
  description?: string | null;
  startTime?: Date;
  endTime?: Date;
}

export function validateUpdateMeetingDto(
  payload: unknown
): UpdateMeetingDto {
  if (!payload || typeof payload !== "object") {
    throw new ValidationError("Request body must be an object.");
  }

  const raw = payload as Record<string, unknown>;
  const dto: UpdateMeetingDto = {};

  if (typeof raw.title === "string") {
    dto.title = raw.title.trim();
  }

  if (typeof raw.description === "string") {
    dto.description = raw.description;
  }

  if (raw.startTime !== undefined) {
    const start = new Date(raw.startTime as string);

    if (Number.isNaN(start.getTime())) {
      throw new ValidationError("`startTime` must be a valid date.");
    }

    dto.startTime = start;
  }

  if (raw.endTime !== undefined) {
    const end = new Date(raw.endTime as string);

    if (Number.isNaN(end.getTime())) {
      throw new ValidationError("`endTime` must be a valid date.");
    }

    dto.endTime = end;
  }

  if (dto.startTime && dto.endTime && dto.startTime >= dto.endTime) {
    throw new ValidationError("`startTime` must be before `endTime`.");
  }

  return dto;
}


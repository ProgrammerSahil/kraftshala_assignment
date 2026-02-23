import { ValidationError } from "../../../utils/errors";

export interface ListMeetingsQueryDto {
  userId?: number;
  startDate?: Date;
  endDate?: Date;
}

export function validateListMeetingsQuery(
  query: unknown
): ListMeetingsQueryDto {
  if (!query || typeof query !== "object") {
    return {};
  }

  const raw = query as Record<string, unknown>;
  const dto: ListMeetingsQueryDto = {};

  if (raw.userId !== undefined) {
    const userId = Number(raw.userId);

    if (Number.isNaN(userId)) {
      throw new ValidationError("`userId` must be a number.");
    }

    dto.userId = userId;
  }

  if (raw.startDate !== undefined) {
    const start = new Date(raw.startDate as string);

    if (Number.isNaN(start.getTime())) {
      throw new ValidationError("`startDate` must be a valid date.");
    }

    dto.startDate = start;
  }

  if (raw.endDate !== undefined) {
    const end = new Date(raw.endDate as string);

    if (Number.isNaN(end.getTime())) {
      throw new ValidationError("`endDate` must be a valid date.");
    }

    dto.endDate = end;
  }

  if (dto.startDate && dto.endDate && dto.startDate > dto.endDate) {
    throw new ValidationError(
      "`startDate` must be before or equal to `endDate`."
    );
  }

  return dto;
}


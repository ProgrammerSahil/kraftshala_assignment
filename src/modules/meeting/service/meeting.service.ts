import { Op } from "sequelize";
import { Meeting } from "../module";
import { validateCreateMeetingDto } from "../dto/createMeeting.dto";
import { validateUpdateMeetingDto } from "../dto/updateMeeting.dto";
import { validateListMeetingsQuery } from "../dto/listMeetings.dto";
import { getUserById } from "./user.service";
import {
  ConflictError,
  NotFoundError,
} from "../../../utils/errors";

export async function createMeeting(payload: unknown): Promise<Meeting> {
  const dto = validateCreateMeetingDto(payload);
  await getUserById(dto.userId);

  await assertNoTimeConflict({
    userId: dto.userId,
    startTime: dto.startTime,
    endTime: dto.endTime,
  });

  return Meeting.create({
    userId: dto.userId,
    title: dto.title,
    description: dto.description ?? null,
    startTime: dto.startTime,
    endTime: dto.endTime,
  });
}

export async function listMeetings(
  queryParams: unknown
): Promise<Meeting[]> {
  const query = validateListMeetingsQuery(queryParams);

  const where: any = {};

  if (query.userId !== undefined) {
    where.userId = query.userId;
  }

  if (query.startDate || query.endDate) {
    where.startTime = {};

    if (query.startDate) {
      where.startTime[Op.gte] = query.startDate;
    }

    if (query.endDate) {
      where.startTime[Op.lte] = query.endDate;
    }
  }

  return Meeting.findAll({
    where,
    order: [["startTime", "ASC"]],
  });
}

export async function getMeetingById(id: number): Promise<Meeting> {
  const meeting = await Meeting.findByPk(id);

  if (!meeting) {
    throw new NotFoundError("Meeting not found.");
  }

  return meeting;
}

export async function updateMeeting(
  id: number,
  payload: unknown
): Promise<Meeting> {
  const meeting = await getMeetingById(id);
  const dto = validateUpdateMeetingDto(payload);

  const startTime = dto.startTime ?? meeting.startTime;
  const endTime = dto.endTime ?? meeting.endTime;

  await assertNoTimeConflict({
    userId: meeting.userId,
    startTime,
    endTime,
    excludeMeetingId: id,
  });

  meeting.title = dto.title ?? meeting.title;
  meeting.description = dto.description ?? meeting.description;
  meeting.startTime = startTime;
  meeting.endTime = endTime;

  await meeting.save();

  return meeting;
}

export async function deleteMeeting(id: number): Promise<void> {
  const meeting = await getMeetingById(id);
  await meeting.destroy();
}

async function assertNoTimeConflict(params: {
  userId: number;
  startTime: Date;
  endTime: Date;
  excludeMeetingId?: number;
}): Promise<void> {
  const { userId, startTime, endTime, excludeMeetingId } = params;

  const where: any = {
    userId,
    startTime: { [Op.lt]: endTime },
    endTime: { [Op.gt]: startTime },
  };

  if (excludeMeetingId !== undefined) {
    where.id = { [Op.ne]: excludeMeetingId };
  }

  const conflict = await Meeting.findOne({ where });

  if (conflict) {
    throw new ConflictError("Time slot is already booked for this user.", {
      existingMeetingId: conflict.id,
    });
  }
}


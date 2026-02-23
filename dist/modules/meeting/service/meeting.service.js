"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMeeting = createMeeting;
exports.listMeetings = listMeetings;
exports.getMeetingById = getMeetingById;
exports.updateMeeting = updateMeeting;
exports.deleteMeeting = deleteMeeting;
const sequelize_1 = require("sequelize");
const module_1 = require("../module");
const createMeeting_dto_1 = require("../dto/createMeeting.dto");
const updateMeeting_dto_1 = require("../dto/updateMeeting.dto");
const listMeetings_dto_1 = require("../dto/listMeetings.dto");
const user_service_1 = require("./user.service");
const errors_1 = require("../../../utils/errors");
async function createMeeting(payload) {
    const dto = (0, createMeeting_dto_1.validateCreateMeetingDto)(payload);
    // Make sure the owner exists before creating anything.
    await (0, user_service_1.getUserById)(dto.userId);
    await assertNoTimeConflict({
        userId: dto.userId,
        startTime: dto.startTime,
        endTime: dto.endTime,
    });
    return module_1.Meeting.create({
        userId: dto.userId,
        title: dto.title,
        description: dto.description ?? null,
        startTime: dto.startTime,
        endTime: dto.endTime,
    });
}
async function listMeetings(queryParams) {
    const query = (0, listMeetings_dto_1.validateListMeetingsQuery)(queryParams);
    const where = {};
    if (query.userId !== undefined) {
        where.userId = query.userId;
    }
    if (query.startDate || query.endDate) {
        where.startTime = {};
        if (query.startDate) {
            where.startTime[sequelize_1.Op.gte] = query.startDate;
        }
        if (query.endDate) {
            where.startTime[sequelize_1.Op.lte] = query.endDate;
        }
    }
    return module_1.Meeting.findAll({
        where,
        order: [["startTime", "ASC"]],
    });
}
async function getMeetingById(id) {
    const meeting = await module_1.Meeting.findByPk(id);
    if (!meeting) {
        throw new errors_1.NotFoundError("Meeting not found.");
    }
    return meeting;
}
async function updateMeeting(id, payload) {
    const meeting = await getMeetingById(id);
    const dto = (0, updateMeeting_dto_1.validateUpdateMeetingDto)(payload);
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
async function deleteMeeting(id) {
    const meeting = await getMeetingById(id);
    await meeting.destroy();
}
async function assertNoTimeConflict(params) {
    const { userId, startTime, endTime, excludeMeetingId } = params;
    const where = {
        userId,
        startTime: { [sequelize_1.Op.lt]: endTime },
        endTime: { [sequelize_1.Op.gt]: startTime },
    };
    if (excludeMeetingId !== undefined) {
        where.id = { [sequelize_1.Op.ne]: excludeMeetingId };
    }
    const conflict = await module_1.Meeting.findOne({ where });
    if (conflict) {
        throw new errors_1.ConflictError("Time slot is already booked for this user.", {
            existingMeetingId: conflict.id,
        });
    }
}

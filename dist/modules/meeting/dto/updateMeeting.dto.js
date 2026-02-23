"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUpdateMeetingDto = validateUpdateMeetingDto;
const errors_1 = require("../../../utils/errors");
function validateUpdateMeetingDto(payload) {
    if (!payload || typeof payload !== "object") {
        throw new errors_1.ValidationError("Request body must be an object.");
    }
    const raw = payload;
    const dto = {};
    if (typeof raw.title === "string") {
        dto.title = raw.title.trim();
    }
    if (typeof raw.description === "string") {
        dto.description = raw.description;
    }
    if (raw.startTime !== undefined) {
        const start = new Date(raw.startTime);
        if (Number.isNaN(start.getTime())) {
            throw new errors_1.ValidationError("`startTime` must be a valid date.");
        }
        dto.startTime = start;
    }
    if (raw.endTime !== undefined) {
        const end = new Date(raw.endTime);
        if (Number.isNaN(end.getTime())) {
            throw new errors_1.ValidationError("`endTime` must be a valid date.");
        }
        dto.endTime = end;
    }
    if (dto.startTime && dto.endTime && dto.startTime >= dto.endTime) {
        throw new errors_1.ValidationError("`startTime` must be before `endTime`.");
    }
    return dto;
}

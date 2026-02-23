"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCreateMeetingDto = validateCreateMeetingDto;
const errors_1 = require("../../../utils/errors");
function validateCreateMeetingDto(payload) {
    if (!payload || typeof payload !== "object") {
        throw new errors_1.ValidationError("Request body must be an object.");
    }
    const { userId, title, description, startTime, endTime } = payload;
    if (typeof userId !== "number") {
        throw new errors_1.ValidationError("`userId` (number) is required.");
    }
    if (typeof title !== "string" || !title.trim()) {
        throw new errors_1.ValidationError("`title` is required.");
    }
    const start = new Date(startTime);
    const end = new Date(endTime);
    if (Number.isNaN(start.getTime())) {
        throw new errors_1.ValidationError("`startTime` must be a valid date.");
    }
    if (Number.isNaN(end.getTime())) {
        throw new errors_1.ValidationError("`endTime` must be a valid date.");
    }
    if (start >= end) {
        throw new errors_1.ValidationError("`startTime` must be before `endTime`.");
    }
    return {
        userId,
        title: title.trim(),
        description: typeof description === "string" ? description : null,
        startTime: start,
        endTime: end,
    };
}

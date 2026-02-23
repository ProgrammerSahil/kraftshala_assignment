"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateListMeetingsQuery = validateListMeetingsQuery;
const errors_1 = require("../../../utils/errors");
function validateListMeetingsQuery(query) {
    if (!query || typeof query !== "object") {
        return {};
    }
    const raw = query;
    const dto = {};
    if (raw.userId !== undefined) {
        const userId = Number(raw.userId);
        if (Number.isNaN(userId)) {
            throw new errors_1.ValidationError("`userId` must be a number.");
        }
        dto.userId = userId;
    }
    if (raw.startDate !== undefined) {
        const start = new Date(raw.startDate);
        if (Number.isNaN(start.getTime())) {
            throw new errors_1.ValidationError("`startDate` must be a valid date.");
        }
        dto.startDate = start;
    }
    if (raw.endDate !== undefined) {
        const end = new Date(raw.endDate);
        if (Number.isNaN(end.getTime())) {
            throw new errors_1.ValidationError("`endDate` must be a valid date.");
        }
        dto.endDate = end;
    }
    if (dto.startDate && dto.endDate && dto.startDate > dto.endDate) {
        throw new errors_1.ValidationError("`startDate` must be before or equal to `endDate`.");
    }
    return dto;
}

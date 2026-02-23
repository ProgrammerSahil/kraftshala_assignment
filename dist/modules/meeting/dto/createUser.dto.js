"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCreateUserDto = validateCreateUserDto;
const errors_1 = require("../../../utils/errors");
function validateCreateUserDto(payload) {
    const { name, email } = payload ?? {};
    if (!name || typeof name !== "string") {
        throw new errors_1.ValidationError("Field 'name' is required");
    }
    if (!email || typeof email !== "string") {
        throw new errors_1.ValidationError("Field 'email' is required");
    }
    return { name: name.trim(), email: email.toLowerCase().trim() };
}

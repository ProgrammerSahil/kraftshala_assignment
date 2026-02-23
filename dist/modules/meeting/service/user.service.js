"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
exports.getUserById = getUserById;
const module_1 = require("../module");
const errors_1 = require("../../../utils/errors");
async function createUser(payload) {
    const existingUser = await module_1.User.findOne({
        where: { email: payload.email },
    });
    if (existingUser) {
        throw new errors_1.ConflictError("A user with this email already exists.");
    }
    return module_1.User.create({
        name: payload.name,
        email: payload.email,
    });
}
async function getUserById(id) {
    const user = await module_1.User.findByPk(id);
    if (!user) {
        throw new errors_1.NotFoundError("User not found.");
    }
    return user;
}

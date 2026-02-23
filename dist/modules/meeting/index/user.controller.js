"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRouter = void 0;
const express_1 = require("express");
const createUser_dto_1 = require("../dto/createUser.dto");
const user_service_1 = require("../service/user.service");
exports.userRouter = (0, express_1.Router)();
exports.userRouter.post("/", async (req, res) => {
    const dto = (0, createUser_dto_1.validateCreateUserDto)(req.body);
    const user = await (0, user_service_1.createUser)(dto);
    res.status(201).json(user);
});
exports.userRouter.get("/:id", async (req, res) => {
    const id = Number(req.params.id);
    const user = await (0, user_service_1.getUserById)(id);
    res.status(200).json(user);
});

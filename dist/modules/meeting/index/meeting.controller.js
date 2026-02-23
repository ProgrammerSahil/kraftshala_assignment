"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.meetingRouter = void 0;
const express_1 = require("express");
const meeting_service_1 = require("../service/meeting.service");
exports.meetingRouter = (0, express_1.Router)();
exports.meetingRouter.post("/", async (req, res) => {
    const meeting = await (0, meeting_service_1.createMeeting)(req.body);
    res.status(201).json(meeting);
});
exports.meetingRouter.get("/", async (req, res) => {
    const meetings = await (0, meeting_service_1.listMeetings)(req.query);
    res.status(200).json(meetings);
});
exports.meetingRouter.get("/:id", async (req, res) => {
    const id = Number(req.params.id);
    const meeting = await (0, meeting_service_1.getMeetingById)(id);
    res.status(200).json(meeting);
});
exports.meetingRouter.put("/:id", async (req, res) => {
    const id = Number(req.params.id);
    const meeting = await (0, meeting_service_1.updateMeeting)(id, req.body);
    res.status(200).json(meeting);
});
exports.meetingRouter.delete("/:id", async (req, res) => {
    const id = Number(req.params.id);
    await (0, meeting_service_1.deleteMeeting)(id);
    res.status(204).send();
});

import { Request, Response, Router } from "express";
import {
  createMeeting,
  deleteMeeting,
  getMeetingById,
  listMeetings,
  updateMeeting,
} from "../service/meeting.service";

export const meetingRouter = Router();

meetingRouter.post("/", async (req: Request, res: Response) => {
  const meeting = await createMeeting(req.body);

  res.status(201).json(meeting);
});

meetingRouter.get("/", async (req: Request, res: Response) => {
  const meetings = await listMeetings(req.query);

  res.status(200).json(meetings);
});

meetingRouter.get("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const meeting = await getMeetingById(id);

  res.status(200).json(meeting);
});

meetingRouter.put("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const meeting = await updateMeeting(id, req.body);

  res.status(200).json(meeting);
});

meetingRouter.delete("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  await deleteMeeting(id);

  res.status(204).send();
});


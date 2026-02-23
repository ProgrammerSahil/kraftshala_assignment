import { Express } from "express";
import {
  meetingRouter,
  userRouter,
} from "../modules/meeting/index";

export function registerRoutes(app: Express): void {
  app.use("/users", userRouter);
  app.use("/meetings", meetingRouter);
}


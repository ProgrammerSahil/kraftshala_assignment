import { Request, Response, Router } from "express";
import { validateCreateUserDto } from "../dto/createUser.dto";
import { createUser, getUserById } from "../service/user.service";

export const userRouter = Router();

userRouter.post("/", async (req: Request, res: Response) => {
  const dto = validateCreateUserDto(req.body);
  const user = await createUser(dto);

  res.status(201).json(user);
});

userRouter.get("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = await getUserById(id);

  res.status(200).json(user);
});


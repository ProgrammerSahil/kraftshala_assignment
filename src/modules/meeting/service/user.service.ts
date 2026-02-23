import { User } from "../module";
import { CreateUserDto } from "../dto/createUser.dto";
import { ConflictError, NotFoundError } from "../../../utils/errors";

export async function createUser(
  payload: CreateUserDto
): Promise<User> {
  const existingUser = await User.findOne({
    where: { email: payload.email },
  });

  if (existingUser) {
    throw new ConflictError("A user with this email already exists.");
  }

  return User.create({
    name: payload.name,
    email: payload.email,
  });
}

export async function getUserById(id: number): Promise<User> {
  const user = await User.findByPk(id);

  if (!user) {
    throw new NotFoundError("User not found.");
  }

  return user;
}


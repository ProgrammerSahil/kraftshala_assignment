import { ValidationError } from "../../../utils/errors";

export interface CreateUserDto {
  name: string;
  email: string;
}

export function validateCreateUserDto(payload: any): CreateUserDto {
  const { name, email } = payload ?? {};

  if (!name || typeof name !== "string") {
    throw new ValidationError("Field 'name' is required");
  }

  if (!email || typeof email !== "string") {
    throw new ValidationError("Field 'email' is required");
  }

  return { name: name.trim(), email: email.toLowerCase().trim() };
}

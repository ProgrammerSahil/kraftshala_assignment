export interface UserAttributes {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export type UserCreationAttributes = Omit<
  UserAttributes,
  "id" | "createdAt" | "updatedAt"
>;


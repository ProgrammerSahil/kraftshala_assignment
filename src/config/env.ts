import { Dialect } from "sequelize";

export interface DatabaseConfig {
  dialect: Dialect;
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
  socketPath?: string;
}

const defaultDialect = (process.env.DB_DIALECT as Dialect) || "mysql";

export const dbConfig: DatabaseConfig = {
  dialect: defaultDialect,
  host: process.env.DB_HOST || "localhost",
  port:
    Number(process.env.DB_PORT) ||
    (defaultDialect === "mysql" ? 3306 : 5432),
  database: process.env.DB_NAME || "meetings_db",
  username: process.env.DB_USER || "meetings_user",
  password: process.env.DB_PASSWORD || "password",
  socketPath: process.env.DB_SOCKET,
};
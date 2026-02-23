"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dbConfig = void 0;
const defaultDialect = process.env.DB_DIALECT || "mysql";
exports.dbConfig = {
    dialect: defaultDialect,
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) ||
        (defaultDialect === "mysql" ? 3306 : 5432),
    database: process.env.DB_NAME || "meetings_db",
    username: process.env.DB_USER || "meetings_user",
    password: process.env.DB_PASSWORD || "password",
    socketPath: process.env.DB_SOCKET,
};

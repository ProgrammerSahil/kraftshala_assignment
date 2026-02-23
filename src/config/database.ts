import { Sequelize } from "sequelize";
import { dbConfig } from "./env";
import {
  associateMeetingModels,
  initMeetingModels,
} from "../modules/meeting/module";

let sequelize: Sequelize | null = null;

export function getSequelize(): Sequelize {
  if (!sequelize) {
    throw new Error("Database has not been initialized yet.");
  }

  return sequelize;
}

export async function initDatabase(): Promise<void> {
  if (!sequelize) {
    const options: any = {
      dialect: dbConfig.dialect,
      logging: false,
    };

    if (dbConfig.socketPath) {
      options.dialectOptions = { socketPath: dbConfig.socketPath };
    } else {
      options.host = dbConfig.host;
      options.port = dbConfig.port;
    }

    sequelize = new Sequelize(
      dbConfig.database,
      dbConfig.username,
      dbConfig.password,
      options
    );

    initMeetingModels(sequelize);
    associateMeetingModels();
  }

  await sequelize.authenticate();
  await sequelize.sync();
}
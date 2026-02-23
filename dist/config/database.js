"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSequelize = getSequelize;
exports.initDatabase = initDatabase;
const sequelize_1 = require("sequelize");
const env_1 = require("./env");
const module_1 = require("../modules/meeting/module");
let sequelize = null;
function getSequelize() {
    if (!sequelize) {
        throw new Error("Database has not been initialized yet.");
    }
    return sequelize;
}
async function initDatabase() {
    if (!sequelize) {
        const options = {
            dialect: env_1.dbConfig.dialect,
            logging: false,
        };
        if (env_1.dbConfig.socketPath) {
            options.dialectOptions = { socketPath: env_1.dbConfig.socketPath };
        }
        else {
            options.host = env_1.dbConfig.host;
            options.port = env_1.dbConfig.port;
        }
        sequelize = new sequelize_1.Sequelize(env_1.dbConfig.database, env_1.dbConfig.username, env_1.dbConfig.password, options);
        (0, module_1.initMeetingModels)(sequelize);
        (0, module_1.associateMeetingModels)();
    }
    await sequelize.authenticate();
    await sequelize.sync();
}

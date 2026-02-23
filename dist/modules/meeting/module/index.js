"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Meeting = exports.User = void 0;
exports.initMeetingModels = initMeetingModels;
exports.associateMeetingModels = associateMeetingModels;
const user_model_1 = require("./user.model");
Object.defineProperty(exports, "User", { enumerable: true, get: function () { return user_model_1.User; } });
const meeting_model_1 = require("./meeting.model");
Object.defineProperty(exports, "Meeting", { enumerable: true, get: function () { return meeting_model_1.Meeting; } });
const user_model_2 = require("./user.model");
const meeting_model_2 = require("./meeting.model");
function initMeetingModels(sequelize) {
    (0, user_model_2.initUserModel)(sequelize);
    (0, meeting_model_2.initMeetingModel)(sequelize);
}
function associateMeetingModels() {
    user_model_1.User.hasMany(meeting_model_1.Meeting, {
        foreignKey: "userId",
        as: "meetings",
    });
    meeting_model_1.Meeting.belongsTo(user_model_1.User, {
        foreignKey: "userId",
        as: "user",
    });
}

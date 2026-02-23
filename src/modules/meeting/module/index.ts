import { Sequelize } from "sequelize";
import { User } from "./user.model";
import { Meeting } from "./meeting.model";
import { initUserModel } from "./user.model";
import { initMeetingModel } from "./meeting.model";

export function initMeetingModels(sequelize: Sequelize): void {
  initUserModel(sequelize);
  initMeetingModel(sequelize);
}

export function associateMeetingModels(): void {
  User.hasMany(Meeting, {
    foreignKey: "userId",
    as: "meetings",
  });

  Meeting.belongsTo(User, {
    foreignKey: "userId",
    as: "user",
  });
}

export { User, Meeting };


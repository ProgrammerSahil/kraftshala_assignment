import {
  DataTypes,
  Model,
  Sequelize,
} from "sequelize";
import {
  MeetingAttributes,
  MeetingCreationAttributes,
} from "../interface/meeting.interface";

export class Meeting
  extends Model<MeetingAttributes, MeetingCreationAttributes>
  implements MeetingAttributes
{
  public id!: number;
  public userId!: number;
  public title!: string;
  public description?: string | null;
  public startTime!: Date;
  public endTime!: Date;
  public createdAt!: Date;
  public updatedAt!: Date;
}

export function initMeetingModel(sequelize: Sequelize): void {
  Meeting.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        field: "user_id",
      },
      title: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      startTime: {
        type: DataTypes.DATE,
        allowNull: false,
        field: "start_time",
      },
      endTime: {
        type: DataTypes.DATE,
        allowNull: false,
        field: "end_time",
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: "created_at",
        defaultValue: DataTypes.NOW,
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: "updated_at",
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: "meetings",
      timestamps: true,
      underscored: true,
    }
  );
}


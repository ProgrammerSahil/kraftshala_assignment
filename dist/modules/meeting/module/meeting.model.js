"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Meeting = void 0;
exports.initMeetingModel = initMeetingModel;
const sequelize_1 = require("sequelize");
class Meeting extends sequelize_1.Model {
}
exports.Meeting = Meeting;
function initMeetingModel(sequelize) {
    Meeting.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true,
        },
        userId: {
            type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
            allowNull: false,
            field: "user_id",
        },
        title: {
            type: sequelize_1.DataTypes.STRING(200),
            allowNull: false,
        },
        description: {
            type: sequelize_1.DataTypes.TEXT,
            allowNull: true,
        },
        startTime: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: false,
            field: "start_time",
        },
        endTime: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: false,
            field: "end_time",
        },
        createdAt: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: false,
            field: "created_at",
            defaultValue: sequelize_1.DataTypes.NOW,
        },
        updatedAt: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: false,
            field: "updated_at",
            defaultValue: sequelize_1.DataTypes.NOW,
        },
    }, {
        sequelize,
        tableName: "meetings",
        timestamps: true,
        underscored: true,
    });
}

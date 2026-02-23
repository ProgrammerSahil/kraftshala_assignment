"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerRoutes = registerRoutes;
const index_1 = require("../modules/meeting/index");
function registerRoutes(app) {
    app.use("/users", index_1.userRouter);
    app.use("/meetings", index_1.meetingRouter);
}

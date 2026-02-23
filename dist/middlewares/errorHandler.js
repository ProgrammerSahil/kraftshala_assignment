"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const errors_1 = require("../utils/errors");
function errorHandler(error, _req, res, _next) {
    if (error instanceof errors_1.AppError) {
        res.status(error.statusCode).json({
            message: error.message,
            details: error.details ?? null,
        });
        return;
    }
    console.error("Unexpected error", error);
    res.status(500).json({
        message: "Something went wrong. Please try again later.",
    });
}

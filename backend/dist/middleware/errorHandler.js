"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const AppError_1 = require("@/utils/AppError");
const constants_1 = require("@/constants");
const logger_1 = require("@/utils/logger");
function errorHandler(err, _req, res, _next) {
    if (err instanceof AppError_1.AppError) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
        return;
    }
    (0, logger_1.logError)(err, 'Unhandled');
    res.status(constants_1.HTTP_STATUS.INTERNAL_ERROR).json({
        success: false,
        message: process.env.NODE_ENV === 'production'
            ? 'Internal server error'
            : err.message,
    });
}
//# sourceMappingURL=errorHandler.js.map
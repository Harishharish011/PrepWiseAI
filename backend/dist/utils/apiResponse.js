"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendSuccess = sendSuccess;
exports.sendError = sendError;
const constants_1 = require("@/constants");
function sendSuccess(res, data, message = 'Success', statusCode = constants_1.HTTP_STATUS.OK) {
    const response = {
        success: true,
        message,
        data,
    };
    res.status(statusCode).json(response);
}
function sendError(res, message, statusCode = constants_1.HTTP_STATUS.INTERNAL_ERROR, errors) {
    const response = {
        success: false,
        message,
        errors,
    };
    res.status(statusCode).json(response);
}
//# sourceMappingURL=apiResponse.js.map
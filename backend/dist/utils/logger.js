"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestLogger = void 0;
exports.logError = logError;
exports.logInfo = logInfo;
const morgan_1 = __importDefault(require("morgan"));
const stream = {
    write: (message) => {
        console.log(message.trim());
    },
};
exports.requestLogger = (0, morgan_1.default)(':method :url :status :res[content-length] - :response-time ms', { stream });
function logError(error, context) {
    const timestamp = new Date().toISOString();
    console.error(`[ERROR] ${timestamp} ${context ? `[${context}]` : ''} ${error.message}`);
    if (process.env.NODE_ENV === 'development') {
        console.error(error.stack);
    }
}
function logInfo(message, context) {
    const timestamp = new Date().toISOString();
    console.log(`[INFO] ${timestamp} ${context ? `[${context}]` : ''} ${message}`);
}
//# sourceMappingURL=logger.js.map
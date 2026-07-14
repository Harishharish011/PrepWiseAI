"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const config_1 = require("./config");
const logger_1 = require("./utils/logger");
async function bootstrap() {
    try {
        await (0, config_1.connectDatabase)();
        const server = app_1.default.listen(config_1.env.PORT, () => {
            (0, logger_1.logInfo)(`Server running on port ${config_1.env.PORT} in ${config_1.env.NODE_ENV} mode`, 'Server');
        });
        const gracefulShutdown = (signal) => {
            (0, logger_1.logInfo)(`${signal} received. Starting graceful shutdown...`, 'Server');
            server.close(() => {
                (0, logger_1.logInfo)('Server closed', 'Server');
                process.exit(0);
            });
            setTimeout(() => {
                (0, logger_1.logInfo)('Forced shutdown after timeout', 'Server');
                process.exit(1);
            }, 10000);
        };
        process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
        process.on('SIGINT', () => gracefulShutdown('SIGINT'));
        process.on('unhandledRejection', (reason) => {
            console.error('[Server] Unhandled Rejection:', reason);
        });
        process.on('uncaughtException', (error) => {
            console.error('[Server] Uncaught Exception:', error);
            process.exit(1);
        });
    }
    catch (error) {
        console.error('[Server] Failed to start:', error);
        process.exit(1);
    }
}
bootstrap();
//# sourceMappingURL=server.js.map
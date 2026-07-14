"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDatabase = connectDatabase;
exports.disconnectDatabase = disconnectDatabase;
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./env");
let isConnected = false;
async function connectDatabase() {
    if (isConnected) {
        return;
    }
    try {
        mongoose_1.default.set('strictQuery', true);
        const conn = await mongoose_1.default.connect(env_1.env.MONGODB_URI);
        isConnected = true;
        console.log(`[DB] MongoDB connected: ${conn.connection.host}`);
    }
    catch (error) {
        console.error('[DB] MongoDB connection error:', error);
        process.exit(1);
    }
    mongoose_1.default.connection.on('error', (err) => {
        console.error('[DB] MongoDB error:', err);
    });
    mongoose_1.default.connection.on('disconnected', () => {
        console.warn('[DB] MongoDB disconnected');
        isConnected = false;
    });
}
async function disconnectDatabase() {
    if (!isConnected)
        return;
    await mongoose_1.default.disconnect();
    isConnected = false;
    console.log('[DB] MongoDB disconnected');
}
//# sourceMappingURL=db.js.map
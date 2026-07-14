"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const RefreshToken_1 = __importDefault(require("@/models/RefreshToken"));
class RefreshTokenRepository {
    async findByToken(token) {
        return RefreshToken_1.default.findOne({ token });
    }
    async create(userId, token, expiresAt) {
        const refreshToken = new RefreshToken_1.default({ userId, token, expiresAt });
        return refreshToken.save();
    }
    async deleteByToken(token) {
        const result = await RefreshToken_1.default.findOneAndDelete({ token });
        return !!result;
    }
    async deleteByUser(userId) {
        const result = await RefreshToken_1.default.deleteMany({ userId });
        return result.deletedCount > 0;
    }
    async deleteExpired() {
        const result = await RefreshToken_1.default.deleteMany({
            expiresAt: { $lt: new Date() },
        });
        return result.deletedCount;
    }
}
exports.default = new RefreshTokenRepository();
//# sourceMappingURL=RefreshTokenRepository.js.map
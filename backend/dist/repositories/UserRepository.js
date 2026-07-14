"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const User_1 = __importDefault(require("@/models/User"));
class UserRepository {
    async findById(id) {
        return User_1.default.findById(id);
    }
    async findByEmail(email) {
        return User_1.default.findOne({ email: email.toLowerCase() });
    }
    async findByEmailWithPassword(email) {
        return User_1.default.findOne({ email: email.toLowerCase() }).select('+password');
    }
    async findByVerificationToken(token) {
        return User_1.default.findOne({
            verificationToken: token,
            verificationTokenExpires: { $gt: Date.now() },
        }).select('+verificationToken +verificationTokenExpires');
    }
    async findByResetPasswordToken(token) {
        return User_1.default.findOne({
            resetPasswordToken: token,
            resetPasswordExpires: { $gt: Date.now() },
        }).select('+resetPasswordToken +resetPasswordExpires');
    }
    async create(data) {
        const user = new User_1.default(data);
        return user.save();
    }
    async update(id, data) {
        return User_1.default.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }
    async delete(id) {
        const result = await User_1.default.findByIdAndDelete(id);
        return !!result;
    }
    async exists(email) {
        const user = await User_1.default.findOne({ email: email.toLowerCase() });
        return !!user;
    }
}
exports.default = new UserRepository();
//# sourceMappingURL=UserRepository.js.map
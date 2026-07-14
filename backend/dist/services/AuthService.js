"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_1 = __importDefault(require("crypto"));
const repositories_1 = require("@/repositories");
const config_1 = require("@/config");
const AppError_1 = require("@/utils/AppError");
const email_1 = require("@/utils/email");
const verification_1 = require("@/emails/verification");
const resetPassword_1 = require("@/emails/resetPassword");
const welcome_1 = require("@/emails/welcome");
const constants_1 = require("@/constants");
const uuid_1 = require("uuid");
class AuthService {
    generateAccessToken(payload) {
        return jsonwebtoken_1.default.sign(payload, config_1.env.JWT_SECRET, { expiresIn: config_1.env.JWT_EXPIRE });
    }
    generateRefreshToken() {
        return (0, uuid_1.v4)();
    }
    getRefreshTokenExpiry() {
        const days = parseInt(config_1.env.JWT_REFRESH_EXPIRE) || 7;
        return new Date(Date.now() + days * 24 * 60 * 60 * 1000);
    }
    async register(data) {
        const existingUser = await repositories_1.userRepository.findByEmail(data.email);
        if (existingUser) {
            throw new AppError_1.AppError('Email already registered', constants_1.HTTP_STATUS.CONFLICT);
        }
        const verificationToken = crypto_1.default.randomBytes(32).toString('hex');
        const verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);
        const user = await repositories_1.userRepository.create({
            name: data.name,
            email: data.email,
            password: data.password,
            verificationToken,
            verificationTokenExpires,
        });
        const accessToken = this.generateAccessToken({
            id: user._id.toString(),
            email: user.email,
            role: user.role,
        });
        const refreshTokenValue = this.generateRefreshToken();
        await repositories_1.refreshTokenRepository.create(user._id.toString(), refreshTokenValue, this.getRefreshTokenExpiry());
        try {
            const emailHtml = (0, verification_1.generateVerificationEmail)(user.name, verificationToken);
            await (0, email_1.sendEmail)({
                to: user.email,
                subject: 'Verify your PrepWise AI account',
                html: emailHtml,
            });
        }
        catch {
            // Email sending is non-critical
        }
        return { user, accessToken, refreshToken: refreshTokenValue };
    }
    async login(data) {
        const user = await repositories_1.userRepository.findByEmailWithPassword(data.email);
        if (!user) {
            throw new AppError_1.AppError('Invalid email or password', constants_1.HTTP_STATUS.UNAUTHORIZED);
        }
        const isPasswordValid = await user.comparePassword(data.password);
        if (!isPasswordValid) {
            throw new AppError_1.AppError('Invalid email or password', constants_1.HTTP_STATUS.UNAUTHORIZED);
        }
        user.lastLogin = new Date();
        await user.save();
        const accessToken = this.generateAccessToken({
            id: user._id.toString(),
            email: user.email,
            role: user.role,
        });
        const refreshTokenValue = this.generateRefreshToken();
        await repositories_1.refreshTokenRepository.create(user._id.toString(), refreshTokenValue, this.getRefreshTokenExpiry());
        return { user, accessToken, refreshToken: refreshTokenValue };
    }
    async logout(userId) {
        await repositories_1.refreshTokenRepository.deleteByUser(userId);
    }
    async forgotPassword(email) {
        const user = await repositories_1.userRepository.findByEmail(email);
        if (!user) {
            return;
        }
        const resetToken = crypto_1.default.randomBytes(32).toString('hex');
        const resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
        await repositories_1.userRepository.update(user._id.toString(), {
            resetPasswordToken: resetToken,
            resetPasswordExpires,
        });
        try {
            const emailHtml = (0, resetPassword_1.generateResetPasswordEmail)(user.name, resetToken);
            await (0, email_1.sendEmail)({
                to: user.email,
                subject: 'Reset your PrepWise AI password',
                html: emailHtml,
            });
        }
        catch {
            // Email sending is non-critical
        }
    }
    async resetPassword(token, newPassword) {
        const user = await repositories_1.userRepository.findByResetPasswordToken(token);
        if (!user) {
            throw new AppError_1.AppError('Invalid or expired reset token', constants_1.HTTP_STATUS.BAD_REQUEST);
        }
        await repositories_1.userRepository.update(user._id.toString(), {
            password: newPassword,
            resetPasswordToken: undefined,
            resetPasswordExpires: undefined,
        });
        await repositories_1.refreshTokenRepository.deleteByUser(user._id.toString());
    }
    async verifyEmail(token) {
        const user = await repositories_1.userRepository.findByVerificationToken(token);
        if (!user) {
            throw new AppError_1.AppError('Invalid or expired verification token', constants_1.HTTP_STATUS.BAD_REQUEST);
        }
        await repositories_1.userRepository.update(user._id.toString(), {
            isVerified: true,
            verificationToken: undefined,
            verificationTokenExpires: undefined,
        });
        try {
            const emailHtml = (0, welcome_1.generateWelcomeEmail)(user.name);
            await (0, email_1.sendEmail)({
                to: user.email,
                subject: 'Welcome to PrepWise AI!',
                html: emailHtml,
            });
        }
        catch {
            // Email sending is non-critical
        }
    }
    async refreshToken(token) {
        const refreshTokenDoc = await repositories_1.refreshTokenRepository.findByToken(token);
        if (!refreshTokenDoc) {
            throw new AppError_1.AppError('Invalid refresh token', constants_1.HTTP_STATUS.UNAUTHORIZED);
        }
        if (new Date() > refreshTokenDoc.expiresAt) {
            await repositories_1.refreshTokenRepository.deleteByToken(token);
            throw new AppError_1.AppError('Refresh token expired', constants_1.HTTP_STATUS.UNAUTHORIZED);
        }
        const user = await repositories_1.userRepository.findById(refreshTokenDoc.userId.toString());
        if (!user) {
            throw new AppError_1.AppError('User not found', constants_1.HTTP_STATUS.NOT_FOUND);
        }
        await repositories_1.refreshTokenRepository.deleteByToken(token);
        const accessToken = this.generateAccessToken({
            id: user._id.toString(),
            email: user.email,
            role: user.role,
        });
        const newRefreshToken = this.generateRefreshToken();
        await repositories_1.refreshTokenRepository.create(user._id.toString(), newRefreshToken, this.getRefreshTokenExpiry());
        return { accessToken, refreshToken: newRefreshToken };
    }
    async getMe(userId) {
        const user = await repositories_1.userRepository.findById(userId);
        if (!user) {
            throw new AppError_1.AppError('User not found', constants_1.HTTP_STATUS.NOT_FOUND);
        }
        return user;
    }
}
exports.default = new AuthService();
//# sourceMappingURL=AuthService.js.map
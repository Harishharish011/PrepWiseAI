"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const services_1 = require("@/services");
const apiResponse_1 = require("@/utils/apiResponse");
const catchAsync_1 = require("@/utils/catchAsync");
class AuthController {
    register = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const { name, email, password } = req.body;
        const result = await services_1.authService.register({ name, email, password });
        (0, apiResponse_1.sendSuccess)(res, {
            user: result.user,
            accessToken: result.accessToken,
            refreshToken: result.refreshToken,
        }, 'Registration successful', 201);
    });
    login = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const { email, password } = req.body;
        const result = await services_1.authService.login({ email, password });
        (0, apiResponse_1.sendSuccess)(res, {
            user: result.user,
            accessToken: result.accessToken,
            refreshToken: result.refreshToken,
        }, 'Login successful');
    });
    logout = (0, catchAsync_1.catchAsync)(async (req, res) => {
        await services_1.authService.logout(req.user.id);
        (0, apiResponse_1.sendSuccess)(res, null, 'Logout successful');
    });
    forgotPassword = (0, catchAsync_1.catchAsync)(async (req, res) => {
        await services_1.authService.forgotPassword(req.body.email);
        (0, apiResponse_1.sendSuccess)(res, null, 'Password reset email sent');
    });
    resetPassword = (0, catchAsync_1.catchAsync)(async (req, res) => {
        await services_1.authService.resetPassword(req.body.token, req.body.password);
        (0, apiResponse_1.sendSuccess)(res, null, 'Password reset successful');
    });
    verifyEmail = (0, catchAsync_1.catchAsync)(async (req, res) => {
        await services_1.authService.verifyEmail(req.query.token);
        (0, apiResponse_1.sendSuccess)(res, null, 'Email verified successfully');
    });
    refreshToken = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const result = await services_1.authService.refreshToken(req.body.refreshToken);
        (0, apiResponse_1.sendSuccess)(res, result, 'Token refreshed successfully');
    });
    getMe = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const user = await services_1.authService.getMe(req.user.id);
        (0, apiResponse_1.sendSuccess)(res, { user });
    });
}
exports.default = new AuthController();
//# sourceMappingURL=AuthController.js.map
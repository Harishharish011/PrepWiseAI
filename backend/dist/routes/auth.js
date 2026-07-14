"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("@/controllers");
const middleware_1 = require("@/middleware");
const validators_1 = require("@/validators");
const router = (0, express_1.Router)();
router.post('/register', middleware_1.authLimiter, (0, middleware_1.validate)(validators_1.registerSchema), controllers_1.authController.register);
router.post('/login', middleware_1.authLimiter, (0, middleware_1.validate)(validators_1.loginSchema), controllers_1.authController.login);
router.post('/logout', middleware_1.authenticate, controllers_1.authController.logout);
router.post('/forgot-password', middleware_1.authLimiter, (0, middleware_1.validate)(validators_1.forgotPasswordSchema), controllers_1.authController.forgotPassword);
router.post('/reset-password', (0, middleware_1.validate)(validators_1.resetPasswordSchema), controllers_1.authController.resetPassword);
router.get('/verify-email', (0, middleware_1.validate)(validators_1.verifyEmailSchema), controllers_1.authController.verifyEmail);
router.post('/refresh-token', (0, middleware_1.validate)(validators_1.refreshTokenSchema), controllers_1.authController.refreshToken);
router.get('/me', middleware_1.authenticate, controllers_1.authController.getMe);
exports.default = router;
//# sourceMappingURL=auth.js.map
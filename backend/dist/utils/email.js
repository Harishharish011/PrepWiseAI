"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = sendEmail;
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_1 = require("@/config");
const transporter = nodemailer_1.default.createTransport({
    host: config_1.env.SMTP_HOST,
    port: config_1.env.SMTP_PORT,
    secure: config_1.env.SMTP_PORT === 465,
    auth: {
        user: config_1.env.SMTP_USER,
        pass: config_1.env.SMTP_PASS,
    },
});
async function sendEmail(options) {
    if (!config_1.env.SMTP_USER || !config_1.env.SMTP_PASS) {
        console.warn('[Email] SMTP not configured, skipping email');
        return;
    }
    await transporter.sendMail({
        from: `"PrepWise AI" <${config_1.env.EMAIL_FROM}>`,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text,
    });
}
//# sourceMappingURL=email.js.map
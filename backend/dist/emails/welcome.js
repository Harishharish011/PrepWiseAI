"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateWelcomeEmail = generateWelcomeEmail;
function generateWelcomeEmail(name) {
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body { font-family: 'Inter', -apple-system, sans-serif; background: #faf8f5; margin: 0; padding: 40px 20px; }
        .container { max-width: 480px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
        .header { background: linear-gradient(135deg, #c47d2e, #a86522); padding: 32px; text-align: center; }
        .header h1 { color: white; margin: 0; font-size: 24px; font-family: 'Cormorant Garamond', serif; }
        .body { padding: 32px; }
        .body p { color: #5c534a; line-height: 1.6; margin: 0 0 16px; }
        .btn { display: inline-block; background: linear-gradient(135deg, #c47d2e, #a86522); color: white; text-decoration: none; padding: 14px 32px; border-radius: 9999px; font-weight: 600; font-size: 14px; margin: 16px 0; }
        .footer { padding: 24px 32px; background: #faf8f5; text-align: center; color: #9a8e7e; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header"><h1>Welcome to PrepWise AI!</h1></div>
        <div class="body">
          <p>Hi ${name},</p>
          <p>Your account has been verified! You are now ready to start practicing interviews with AI.</p>
          <p>Here is what you can do:</p>
          <ul style="color: #5c534a; line-height: 1.8;">
            <li>Practice with AI-powered interviews</li>
            <li>Get detailed performance reports</li>
            <li>Track your progress over time</li>
            <li>Identify areas for improvement</li>
          </ul>
          <p style="text-align: center;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/dashboard" class="btn">Start Practicing</a>
          </p>
        </div>
        <div class="footer"><p>&copy; ${new Date().getFullYear()} PrepWise AI. All rights reserved.</p></div>
      </div>
    </body>
    </html>
  `;
}
//# sourceMappingURL=welcome.js.map
import nodemailer from 'nodemailer'
import { env } from '@/config'
import type { EmailOptions } from '@/types'

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_PORT === 465,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
})

export async function sendEmail(options: EmailOptions): Promise<void> {
  if (!env.SMTP_USER || !env.SMTP_PASS) {
    console.warn('[Email] SMTP not configured, skipping email')
    return
  }

  await transporter.sendMail({
    from: `"PrepWise AI" <${env.EMAIL_FROM}>`,
    to: options.to,
    subject: options.subject,
    html: options.html,
    text: options.text,
  })
}

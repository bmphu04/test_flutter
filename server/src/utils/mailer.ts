import nodemailer from 'nodemailer'
import generateWelcomeEmailHTML from './generateWelcomeEmailHTML'
import { getFrontendLoginUrl } from './frontend.utils'

function getSmtpPass() {
  return (process.env.SMTP_PASS || '').replace(/\s/g, '')
}

export async function sendRegistrationSuccessEmail(toEmail: string, name: string) {
  const smtpUser = process.env.SMTP_USER
  if (!smtpUser) {
    throw new Error('SMTP_USER is not configured')
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: smtpUser,
      pass: getSmtpPass()
    }
  })

  const loginUrl = getFrontendLoginUrl()
  const message =
    'Đăng ký tài khoản thành công. Tài khoản của bạn đã được xác thực và sẵn sàng sử dụng.'

  const plainTextMessage =
    `Xin chào ${name},\n\n` +
    `${message}\n\n` +
    `Đăng nhập tại: ${loginUrl}\n\n` +
    'Cảm ơn bạn đã tham gia chương trình hiến máu.'

  const info = await transporter.sendMail({
    from: `"Blood Donation" <${smtpUser}>`,
    to: toEmail,
    subject: 'Tài khoản đã xác thực - Blood Donation',
    text: plainTextMessage,
    html: generateWelcomeEmailHTML({ name, message })
  })

  console.log(`Registration success email sent to ${toEmail} (${info.messageId})`)
}

/** @deprecated Dùng sendRegistrationSuccessEmail — giữ để tương thích resend verify cũ */
export async function sendVerificationEmail(toEmail: string, name: string, _token: string) {
  await sendRegistrationSuccessEmail(toEmail, name)
  return ''
}

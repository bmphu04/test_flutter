import nodemailer from 'nodemailer'
import generateEmailHTML from './generateEmailHTML'

function getSmtpPass() {
  return (process.env.SMTP_PASS || '').replace(/\s/g, '')
}

export async function sendVerificationEmail(toEmail: string, name: string, token: string) {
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

  const verificationLink = `http://localhost:4000/members/verify-email?email_verify_token=${token}`

  const info = await transporter.sendMail({
    from: `"Blood Donation" <${smtpUser}>`,
    to: toEmail,
    subject: 'Verify Your Account - Blood Donation',
    html: generateEmailHTML({
      name,
      buttonText: 'Verify Email',
      message: 'Thank you for registering. Please verify your email by clicking the button below.',
      link: verificationLink
    })
  })

  console.log(`Verification email sent to ${toEmail} (${info.messageId})`)
  return verificationLink
}

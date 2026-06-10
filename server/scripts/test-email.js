require('dotenv').config()
const nodemailer = require('nodemailer')

const pass = (process.env.SMTP_PASS || '').replace(/\s/g, '')
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass
  }
})

transporter
  .sendMail({
    from: `"Blood Donation" <${process.env.SMTP_USER}>`,
    to: 'vietquangthcs@gmail.com',
    subject: 'Verify Your Account - Blood Donation (Test)',
    html: '<p>Test email from blood donation server. Check spam if you do not see this.</p>'
  })
  .then((result) => console.log('SENT OK:', result.messageId))
  .catch((error) => console.error('SEND FAIL:', error.message))

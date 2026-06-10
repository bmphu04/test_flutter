// import { ErrorWithStatus } from '~/models/Errors'
// import HTTP_STATUS from '~/constants/httpStatus'
// import DatabaseService from '~/services/database.services'
// import nodemailer, { Transporter } from 'nodemailer'

// // Định nghĩa interface cho dữ liệu thông báo
// interface NotificationPayload {
//   bloodType: string
//   location: string
//   urgencyLevel: string
// }

// // Khởi tạo Nodemailer transporter
// const transporter: Transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST || 'smtp.gmail.com',
//   port: parseInt(process.env.SMTP_PORT || '587'),
//   secure: process.env.SMTP_SECURE === 'true', // true cho port 465, false cho 587
//   auth: {
//     user: process.env.SMTP_USER, // Email gửi (ví dụ: your-email@gmail.com)
//     pass: process.env.SMTP_PASS // Mật khẩu ứng dụng của Gmail hoặc SMTP
//   }
// })

// export const sendNotification = async (payload: NotificationPayload) => {
//   const { bloodType, location, urgencyLevel } = payload

//   try {
//     // 1. Tìm người hiến máu phù hợp
//     const donors = await DatabaseService.donors
//       .find({
//         bloodType,
//         'location.city': location, // Giả định location là thành phố
//         isActive: true, // Chỉ lấy người hiến sẵn sàng
//         email: { $exists: true, $ne: null } // Đảm bảo có email
//       })
//       .project({ email: 1 }) // Chỉ lấy email
//       .limit(50) // Giới hạn số người nhận
//       .toArray()

//     if (donors.length === 0) {
//       console.warn(`No active donors with email found for blood type ${bloodType} in ${location}`)
//     }

//     // 2. Tìm ngân hàng máu trong khu vực
//     const bloodBanks = await DatabaseService.bloodBanks
//       .find({
//         'location.city': location,
//         'contactInfo.email': { $exists: true, $ne: null } // Đảm bảo có email
//       })
//       .project({ contactInfo: 1 }) // Lấy contactInfo
//       .limit(5)
//       .toArray()

//     // 3. Chuẩn bị nội dung email
//     const emailSubject = `${urgencyLevel} Blood Request for ${bloodType} in ${location}`
//     const emailText = `
//       Urgent: We need ${bloodType} blood at ${location}.
//       Priority: ${urgencyLevel}.
//       Please contact your nearest blood bank or hospital to assist.
//       Thank you for your support!
//     `
//     const emailTextForBanks = `
//       Critical: ${bloodType} blood needed at ${location}.
//       Current inventory is insufficient.
//       Priority: ${urgencyLevel}.
//       Please coordinate to fulfill this request.
//     `

//     // 4. Gửi email đến người hiến
//     const donorEmails = donors.map((donor) => donor.email)
//     const donorEmailPromises =
//       donorEmails.length > 0
//         ? [
//             transporter.sendMail({
//               from: `"Blood Donation System" <${process.env.SMTP_USER}>`,
//               to: donorEmails.join(','), // Gửi cùng lúc đến nhiều người
//               subject: emailSubject,
//               text: emailText
//             })
//           ]
//         : []

//     // 5. Gửi email đến ngân hàng máu
//     const bloodBankEmails = bloodBanks.map((bank) => bank.contactInfo.email)
//     const bloodBankEmailPromises =
//       bloodBankEmails.length > 0
//         ? [
//             transporter.sendMail({
//               from: `"Blood Donation System" <${process.env.SMTP_USER}>`,
//               to: bloodBankEmails.join(','), // Gửi cùng lúc đến nhiều ngân hàng
//               subject: emailSubject,
//               text: emailTextForBanks
//             })
//           ]
//         : []

//     // 6. Thực hiện tất cả các email đồng thời
//     await Promise.all([...donorEmailPromises, ...bloodBankEmailPromises])

//     // Ghi log thành công
//     console.log(
//       `Emails sent for ${bloodType} at ${location}: ${donors.length} donors, ${bloodBanks.length} blood banks`
//     )
//   } catch (error) {
//     // Ném lỗi nếu gửi email thất bại
//     throw new ErrorWithStatus({
//       message: `Failed to send emails: ${(error as Error).message}`,
//       status: HTTP_STATUS.INTERNAL_SERVER_ERROR
//     })
//   }
// }

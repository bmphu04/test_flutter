// ✅ Load biến môi trường trước khi import các module khác
import cors from 'cors'
import { config } from 'dotenv'
import express from 'express'
import fs from 'fs'
import { defaultErrorHandler } from './middlewares/error.middlewares'
import authRouter from './routes/auth.routers'
import usersRouters from './routes/members.routers'
import DatabaseServices from './services/database.services'
import bloodRouters from './routes/blood.routers'
import alertsRouter from './routes/alert.routers'
import adminRouters from './routes/admin.routers'
import usersRouters2 from './routes/users.router'
import facilityRouter from './routes/facility.routers'
import bloodRequestRouter from './routes/bloodRequest.routers'
import donationRouter from './routes/donation.routers'
import donationRegistrationRouter from './routes/donationRegistration.routers'
// import mediasRouter from './routes/medias.routes'
// import staticRouter from './routes/static.routes'

config()

const app = express()
const port = process.env.PORT || 4000
app.use(express.json()) // middleware để parse json
//  CORS phải đặt TRƯỚC tất cả các route để tránh lỗi không gọi được API từ frontend
app.use(
  cors({
    origin: ['http://localhost:3000', 'http://localhost:3001', 'http://10.0.2.2:4000' , 'http://localhost:4000'], // Support multiple frontend ports
    credentials: true // Nếu dùng cookie/session
  })
)
DatabaseServices.connect()

app.use('/members', usersRouters) // route handler đăng kí đăng xuất
app.use('/users', usersRouters2)
app.use('/admins', adminRouters)

app.use('/auth', authRouter)
app.use('/inventory', bloodRouters) // route handler kho máu
console.log('DB_USERS_COLLECTION:', process.env.DB_USERS_COLLECTION)

app.use('/facility', facilityRouter)
app.use('/alerts', alertsRouter) // route handler cho các thông báo khẩn cấp
app.use('/bloodRequests', bloodRequestRouter) // route handler cho các yêu cầu máu
app.use('/donation', donationRouter)
app.use('/donation', donationRouter) // route handler cho các lịch hiến máu
app.use('/donationRegistration', donationRegistrationRouter) // route handler cho các đăng ký hiến máu
app.use(defaultErrorHandler)
// route handler cho các thành viên chính

app.listen(port, () => {
  console.log(`Project  này đang chạy trên post ${port}`)
})

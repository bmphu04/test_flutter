// ✅ Load biến môi trường trước khi import các module khác
import cors from 'cors'
import { config } from 'dotenv'
import express from 'express'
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
import { ensureDemoUser } from './seed/ensureDemoUser'
// import mediasRouter from './routes/medias.routes'
// import staticRouter from './routes/static.routes'

config()

const app = express()
const port = Number(process.env.PORT) || 4000
const isDevelopment = process.argv.includes('development')

app.use(express.json())
app.use(
  cors({
    origin: isDevelopment
      ? true
      : ['http://localhost:3000', 'http://localhost:3001'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
)

app.use('/members', usersRouters)
app.use('/users', usersRouters2)
app.use('/admins', adminRouters)
app.use('/auth', authRouter)
app.use('/inventory', bloodRouters)
app.use('/facility', facilityRouter)
app.use('/alerts', alertsRouter)
app.use('/bloodRequests', bloodRequestRouter)
app.use('/donation', donationRouter)
app.use('/donationRegistration', donationRegistrationRouter)
app.use(defaultErrorHandler)

async function bootstrap() {
  try {
    await DatabaseServices.connect()
    console.log('DB_USERS_COLLECTION:', process.env.DB_USERS_COLLECTION)

    if (isDevelopment) {
      await ensureDemoUser()
    }

    const server = app.listen(port, '0.0.0.0', () => {
      console.log(`Server đang chạy tại http://localhost:${port}`)
      console.log(`Android emulator: http://10.0.2.2:${port}`)
    })

    server.on('error', (error: NodeJS.ErrnoException) => {
      if (error.code === 'EADDRINUSE') {
        console.error(
          `Port ${port} đang được dùng. Tắt process cũ: Stop-Process -Id (Get-NetTCPConnection -LocalPort ${port}).OwningProcess -Force`
        )
      } else {
        console.error('Server error:', error)
      }
      process.exit(1)
    })
  } catch (error) {
    console.error('Không thể khởi động server:', error)
    process.exit(1)
  }
}

bootstrap()

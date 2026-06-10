import { ObjectId } from 'mongodb'
import { UserRole, UserVerifyStatus } from '~/constants/enums'
import DatabaseService from '~/services/database.services'
import { hashPassword } from '~/utils/crypto'

const DEMO_EMAIL = 'student@example.com'
const DEMO_PASSWORD = 'Password@123'

export async function ensureDemoUser() {
  const users = DatabaseService.users
  const now = new Date()
  const password = hashPassword(DEMO_PASSWORD)

  await users.updateOne(
    { email: DEMO_EMAIL },
    {
      $set: {
        name: 'Student Demo',
        gender: 'male',
        email: DEMO_EMAIL,
        citizen_id: '0792020000001',
        date_of_birth: new Date('2000-01-01T00:00:00.000Z'),
        password,
        phone_number: '0900000001',
        blood_type: 'O+',
        medical_conditions: false,
        updated_at: now,
        verify: UserVerifyStatus.Verified,
        role: UserRole.User,
        username: 'student'
      },
      $setOnInsert: {
        _id: new ObjectId(),
        created_at: now,
        email_verify_token: '',
        forgot_password_token: '',
        last_donation_date: null
      }
    },
    { upsert: true }
  )

  console.log(`Demo user ready: ${DEMO_EMAIL}`)
}

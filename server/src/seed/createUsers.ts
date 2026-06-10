import { config } from 'dotenv'
import { ObjectId } from 'mongodb'
import DatabaseService from '~/services/database.services'
import { UserRole, UserVerifyStatus } from '~/constants/enums'
import { hashPassword } from '~/utils/crypto'

config()

const userNames = ['Võ Nhật Hào', 'Trần Thị Cẩm Tiên', 'Nguyễn Hữu Phúc', 'Lý Ngọc Trân', 'Phan Minh Khang']

const streets = [' Bùi Đình Túy', 'Nguyễn Văn Đậu', 'Lê Văn Sỹ', 'Lê Quang Định']
const wards = ['Phường 6', 'Phường 10', 'Phường 12', 'Phường 4']
const districts = ['Quận 1', 'Quận 3', 'Quận Bình Thạnh', 'Quận 9']
const cities = ['TP.HCM']
const countries = ['Việt Nam']
const conditionsList = ['Không bệnh', 'Huyết áp cao', 'Tiểu đường']
const medsList = ['Paracetamol', 'Vitamin C', 'Thuốc huyết áp']
const allergiesList = ['Phấn hoa', 'Hải sản', 'Thuốc kháng sinh', '']

function getRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function getRandomAddress() {
  return {
    street: getRandom(streets),
    ward: getRandom(wards),
    district: getRandom(districts),
    city: getRandom(cities),
    country: getRandom(countries),
    zipcode: `${Math.floor(Math.random() * 90000 + 10000)}`
  }
}

function getRandomMedicalHistory() {
  return {
    conditions: getRandom(conditionsList),
    medications: Math.random() < 0.5 ? getRandom(medsList) : '',
    allergies: Math.random() < 0.5 ? getRandom(allergiesList) : ''
  }
}

async function seedUsers() {
  try {
    await DatabaseService.connect()
    const users = DatabaseService.users

    const basePassword = hashPassword('Demo@123456')

    for (let i = 13; i <= 17; i++) {
      const email = `user${i}@example.com`

      const exists = await users.findOne({ email })
      if (exists) {
        console.log(`User ${email} đã tồn tại.`)
        continue
      }

      const now = new Date()
      const newUser = {
        _id: new ObjectId(),
        name: userNames[i - 13] || `Nguyễn Văn User ${i}`,
        gender: i % 2 === 0 ? 'male' : 'female',
        email,
        citizen_id: `07920${i}00000${i}`,
        date_of_birth: new Date('1991-01-01T00:00:00.000Z'),
        password: basePassword,
        phone_number: `09320900${i}${i}`,
        blood_type: 'A+',
        user_condition: undefined,
        address: getRandomAddress(),
        emergency_contact: {
          name: 'Người thân',
          phoneNumber: `09051234${i}`
        },
        medical_conditions: true,
        MedicalHistory: getRandomMedicalHistory(),
        created_at: now,
        updated_at: now,
        email_verify_token: '',
        forgot_password_token: '',
        verify: UserVerifyStatus.Verified,
        role: UserRole.User,
        location: '',
        username: `user${i}`,
        last_donation_date: null
      }

      await users.insertOne(newUser)
      console.log(`✅ Tạo user thành công: user${i} - ${newUser.name}`)
    }
  } catch (err) {
    console.error('❌ Lỗi tạo user:', err)
  }
}

seedUsers()

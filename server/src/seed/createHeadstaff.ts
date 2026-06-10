import { config } from 'dotenv'
import { ObjectId } from 'mongodb'
import { UserRole, UserVerifyStatus } from '~/constants/enums'
import DatabaseService from '~/services/database.services'
import { hashPassword } from '~/utils/crypto'

config()

const HeadstaffNames = ['Nguyễn Thu Hiền', 'Lê Phương Tuấn', 'Trần ăn Cường']

async function createMultipleHeadStaffs() {
  try {
    await DatabaseService.connect()
    const Headstaffs = DatabaseService.headStaffs

    const basePassword = hashPassword(process.env.HEADSTAFF_PASSWORD || '12345678')

    for (let i = 0; i < HeadstaffNames.length; i++) {
      const name = HeadstaffNames[i]
      const email = `headstaff${i + 1}@example.com`
      const citizen_id = `07920${i}30303`
      const existing = await Headstaffs.findOne({ email })
      if (existing) {
        console.log(` Head staff ${email} đã tồn tại.`)
        continue //Nếu head staff đã tồn tại, thì continue giúp bỏ qua toàn bộ code dưới
      }
      const existing1 = await DatabaseService.headStaffs.findOne({ citizen_id })
      if (existing) {
        console.log(` Head staff ${citizen_id} đã tồn tại.`)
        continue //Nếu head staff đã tồn tại, thì continue giúp bỏ qua toàn bộ code dưới
      }
      const newHeadStaff = {
        _id: new ObjectId(),
        username: `staff${i + 1}`,
        name,
        email,
        password: basePassword,
        citizen_id,
        created_at: new Date(),
        updated_at: new Date(),
        verify: UserVerifyStatus.Verified,
        role: UserRole.Headstaff,

        title: 'Head Staff'
      }

      await Headstaffs.insertOne(newHeadStaff)
      console.log(` Created head staff successfully: ${name}`)
    }
  } catch (error) {
    console.error('Falied head to Created staff :', error)
  }
}

createMultipleHeadStaffs()

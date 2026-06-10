// server/seed/bloodSeed.ts
import { ObjectId } from 'mongodb'
import { config } from 'dotenv'
import DatabaseService from '~/services/database.services'
import { BloodStatus } from '~/constants/enums'

config()

async function seedBloodTypes() {
  try {
    await DatabaseService.connect()

    const bloodInventory = DatabaseService.bloodInventory
    //ở seed addmin hoặc staff mình có thể dùnng findOne để kiểm tra xem đã có dữ liệu hay chưa
    //còn ở đây mình dùng countDocuments để đếm xem có bao nhiêu data trong collection bloods
    // Kiểm tra xem kho máu đã có dữ liệu chưa
    //! kiểm tra tạo mới toàn bộ db
    const existing = await bloodInventory.countDocuments()
    if (existing > 0) {
      console.log(' Kho máu đã tồn tại .')
      return
    }
    //! kiểm tra tạo mới 1 db
    // const existing = await bloodInventory.findOne({ name: 'AB-' })
    // if (existing) {
    //   console.log('AB- đã tồn tại.')
    //   return
    // }
    const now = new Date()
    //! kiểm tra tạo mới 1 nhóm db
    // const existing = await bloodInventory.findOne({
    //   name: { $in: ['AB+', 'AB-', 'O+'] }
    // })
    // if (existing) {
    //   console.log('⚠️ Nhóm máu AB+, AB-, hoặc O+ đã tồn tại.')
    //   return
    // }
    // 8 nhóm máu chính là A+, A-, B+, B-, AB+, AB-, O+, O-
    //
    const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

    const sampleData = bloodTypes.map((type) => ({
      _id: new ObjectId(),
      name: type,

      units: [], // do mơi tao nên để rỗng, có thể thêm sl và ngày hết hạn sau
      status: BloodStatus.EMPTY,
      created_at: now,
      updated_at: now
    }))

    await bloodInventory.insertMany(sampleData)
    console.log('Created Blood Inventory successfully!')
  } catch (error) {
    console.error('Some Error had been caused check your code:', error)
  }
}
seedBloodTypes()

export default seedBloodTypes

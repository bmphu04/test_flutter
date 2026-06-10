import HTTP_STATUS from '~/constants/httpStatus'
import DatabaseService from './database.services'
import { ObjectId } from 'mongodb'
import Facility from '~/models/schema/facility.schemas'
import { CreateFacilityReqBod, updateFacilityInforReqBody } from '~/models/request/facility.request'
import { merge } from 'lodash'
import { ErrorWithStatus } from '~/models/Errors'
import { FACILITIES_MESSAGES } from '~/constants/facility.message'

class facilityService1 {
  async createFacility(payload: CreateFacilityReqBod) {
    const facility_id = new ObjectId()
    const result = DatabaseService.facility.insertOne(
      new Facility({
        ...payload,
        _id: facility_id,
        address: payload.address
      })
    )
  }
  //!------------------------------------------------------|
  async getall() {
    const result = DatabaseService.facility.find().toArray()
    if (!result) {
      throw new Error('Not thing to show')
    }
    return result
  }
  //!-------------------------------------------------------|
  async getFacilityById(facility_id: string) {
    const facility1_id = new ObjectId(facility_id)
    const result = DatabaseService.facility.findOne({ _id: facility1_id })
    if (!result) {
      throw new Error('Not thing to show')
    }
    return result
  }
  //!---------------------------------------------------------------|
  async getFacilityByName(name: string) {
    const result = DatabaseService.facility.findOne({ facility_name: name })
    if (!result) {
      throw new Error('Not thing to show')
    }
    return result
  }
  //!==================================================================|
  async deleteFacility(facility_id: string) {
    const facility_delete = new ObjectId(facility_id)
    const result = DatabaseService.facility.findOneAndDelete({ _id: facility_delete })
    if (!result) {
      throw new Error('Not thing to show')
    }
    return result
  }
  //!----------------------------------------------------------------------------------|
  async updateFacility(facility_id: string, payload: updateFacilityInforReqBody) {
    const facilityObjectId = new ObjectId(facility_id)

    // Lấy dữ liệu hiện tại
    const existingFacility = await DatabaseService.facility.findOne({ _id: facilityObjectId })
    if (!existingFacility) {
      throw new ErrorWithStatus({
        message: FACILITIES_MESSAGES.NOTHING_TO_SHOW,
        status: HTTP_STATUS.NO_CONTENT
      })
    }

    // sử dụng merge từ lodash khúc này
    const merged = merge({}, existingFacility, payload, {
      updated_at: new Date()
    })

    // Cập nhật lại
    const result = await DatabaseService.facility.findOneAndUpdate(
      { _id: facilityObjectId },
      { $set: merged },
      { returnDocument: 'after' }
    )

    return result
  }
}
const facilityService = new facilityService1()
export default facilityService

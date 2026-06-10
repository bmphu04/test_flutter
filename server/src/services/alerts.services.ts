import { ObjectId } from 'mongodb'
import DatabaseServices from '~/services/database.services'
import { CreateAlertReqBody, UpdateAlertReqBody } from '~/models/request/alert.requests'
import { AlertStatus } from '~/constants/enums'
import { ErrorWithStatus } from '~/models/Errors'
import { ALERT_MESSAGES } from '~/constants/alert.message'
import HTTP_STATUS from '~/constants/httpStatus'
import { Alert, AlertType, UnitInfo } from '~/models/schema/alert.schemas'
import DatabaseService from '~/services/database.services'

class AlertService {
  async createAlert(payload: CreateAlertReqBody) {
    // const { staff_citizen_id, member_citizen_id, request_details } = payload
    const { blood_type, quantity, urgency_level, request_date, facility, unit_info, note } = payload.request_details

    // 1. Validate Facility ID is a valid ObjectId
    if (!ObjectId.isValid(facility._id)) {
      throw new ErrorWithStatus({
        message: 'Invalid facility ID format',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }

    // 2. Validate Unit ID
    if (!unit_info || !ObjectId.isValid(unit_info._id)) {
      //Nếu unit_info null,_id không hợp lệ
      throw new ErrorWithStatus({
        message: 'Invalid unit ID format',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }
    const unitId = new ObjectId(unit_info._id)

    // 3. Find staff by citizen_id
    const staff = await DatabaseService.staffs.findOne({ citizen_id: payload.staff_citizen_id })
    if (!staff) {
      throw new ErrorWithStatus({
        message: 'Staff not found with given citizen ID',
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    // 4. Find member by citizen_id
    const member = await DatabaseService.users.findOne({ citizen_id: payload.member_citizen_id })
    if (!member) {
      throw new ErrorWithStatus({
        message: 'Member not found with given citizen ID',
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    // 5. Find facility by ID
    const facilityDoc = await DatabaseService.facility.findOne({
      _id: new ObjectId(facility._id)
    })
    if (!facilityDoc) {
      throw new ErrorWithStatus({
        message: 'Facility not found',
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    // 6. Find unit from nested(long object) bloodInventory.units array
    const parentInventory = await DatabaseService.bloodInventory.findOne({
      'units._id': unitId
    })

    //Truy cập thuộc tính units bên trong parentInventory, nếu có. Nếu undefined, dừng luôn.
    const unitDoc = parentInventory?.units?.find((unit) => unit._id?.toString() === unitId.toString())

    if (!unitDoc) {
      throw new ErrorWithStatus({
        message: 'Blood unit not found',
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    // Tạo object UnitInfo đầy đủ
    const fullUnitInfo: UnitInfo = {
      _id: unitDoc._id!,
      quantity: unitDoc.quantity ?? 0,
      collectionDate: unitDoc.collectionDate ?? new Date(),
      expirationDate: unitDoc.expirationDate ?? new Date()
    }

    // 8. Create new Alert
    const alert = new Alert({
      _id: new ObjectId(),
      staff_info: {
        _id: staff._id,
        full_name: staff.name,
        email: staff.email,
        role: staff.role
      },
      member_info: {
        _id: member._id,
        full_name: member.name,
        email: member.email,
        blood_type: member.blood_type,
        phone: member.phone_number ?? ''
      },
      request_details: {
        blood_type,
        quantity,
        urgency_level,
        request_date: new Date(request_date),
        facility: {
          _id: facilityDoc._id,
          name: facilityDoc.facility_name,
          contactOwner: {
            name: facilityDoc.contact_owner.name,
            phone_number: facilityDoc.contact_owner.phone_number
          }
        },
        unit_info: fullUnitInfo,
        note: note ?? ''
      },
      status: AlertStatus.Pending,
      created_at: new Date(),
      updated_at: new Date(),
      resolved_at: null
    })

    // 9. Insert Alert into DB
    const result = await DatabaseService.alerts.insertOne(alert)

    if (!result.acknowledged) {
      throw new ErrorWithStatus({
        message: ALERT_MESSAGES.CREATE_FAILED,
        status: HTTP_STATUS.INTERNAL_SERVER_ERROR
      })
    }

    return alert
  }
  //!--------------------------------------------------------------------------------------------------------------|

  //get All Alert
  async getAllAlerts() {
    const alerts = await DatabaseServices.alerts.find({}).sort({ created_at: -1 }).toArray()

    return {
      message: 'Fetched all emergency alerts successfully',
      result: alerts
    }
  }
  //!--------------------------------------------------------------------------------------------------------------|

  async getAlertById(alertId: string) {
    if (!ObjectId.isValid(alertId)) {
      throw new ErrorWithStatus({
        message: 'Invalid alert ID format',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }

    const alert = await DatabaseServices.alerts.findOne({
      _id: new ObjectId(alertId)
    })

    if (!alert) {
      throw new ErrorWithStatus({
        message: ALERT_MESSAGES.ALERT_NOT_FOUND,
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    return {
      message: 'Fetched alert successfully',
      result: alert
    }
  }
  //!--------------------------------------------------------------------------------------------------------------|

  //Get all Aert by Facility_id
  async getAlertsFacilityId(facility_id: string) {
    //Validate ObjectId
    if (!ObjectId.isValid(facility_id)) {
      throw new ErrorWithStatus({
        message: 'Invalid facility ID format.',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }

    const facilityObjectId = new ObjectId(facility_id)

    const alerts = await DatabaseServices.alerts
      .find({ 'request_details.facility._id': facilityObjectId }) // chỉnh đúng field
      .sort({ created_at: -1 })
      .toArray()

    if (!alerts.length) {
      throw new ErrorWithStatus({
        message: ALERT_MESSAGES.ALERT_NOT_FOUND,
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    return alerts
  }
  //!--------------------------------------------------------------------------------------------------------------|

  //Update Alert
  async updateAlert(id: string, payload: UpdateAlertReqBody) {
    const alertObjectId = new ObjectId(id)

    const existingAlert = await DatabaseService.alerts.findOne({ _id: alertObjectId })
    if (!existingAlert) {
      throw new ErrorWithStatus({
        message: ALERT_MESSAGES.ALERT_NOT_FOUND,
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    //Nếu alert đã completed thì từ chối mọi cập nhật
    if (existingAlert.status === AlertStatus.Completed) {
      throw new ErrorWithStatus({
        message: 'Cannot update alert because it is already completed',
        status: HTTP_STATUS.CONFLICT
      })
    }

    const updateData: any = {}

    //Update quantity
    if (payload.quantity !== undefined) {
      updateData['request_details.quantity'] = payload.quantity
    }

    //Update urgency_level
    if (payload.urgency_level !== undefined) {
      updateData['request_details.urgency_level'] = payload.urgency_level
    }

    //Update note
    if (payload.note !== undefined) {
      updateData['request_details.note'] = payload.note
    }

    //Update status
    if (payload.status !== undefined) {
      //Nếu chuyển sang completed thì ghi lại thời điểm
      if (payload.status === AlertStatus.Completed) {
        updateData['resolved_at'] = new Date()
      }
      updateData['status'] = payload.status
    }

    updateData['updated_at'] = new Date()

    const result = await DatabaseService.alerts.findOneAndUpdate(
      { _id: alertObjectId },
      { $set: updateData },
      { returnDocument: 'after' }
    )

    if (!result) {
      throw new ErrorWithStatus({
        message: ALERT_MESSAGES.UPDATE_FAILED,
        status: HTTP_STATUS.INTERNAL_SERVER_ERROR
      })
    }

    return result
  }
  //!--------------------------------------------------------------------------------------------------------------|

  //Delete Alert
  async deleteAlert(id: string) {
    const alertObjectId = new ObjectId(id)

    // Tìm alert theo id
    const existingAlert = await DatabaseService.alerts.findOne({ _id: alertObjectId })
    if (!existingAlert) {
      throw new ErrorWithStatus({
        message: ALERT_MESSAGES.ALERT_NOT_FOUND,
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    // Xóa alert
    const result = await DatabaseService.alerts.findOneAndDelete({ _id: alertObjectId })

    if (!result) {
      throw new ErrorWithStatus({
        message: ALERT_MESSAGES.DELETE_FAILED,
        status: HTTP_STATUS.INTERNAL_SERVER_ERROR
      })
    }

    return result
  }
  //!--------------------------------------------------------------------------------------------------------------|

  //Resolve Alert
  async resolveAlertById(alertId: string, note?: string) {
    if (!ObjectId.isValid(alertId)) {
      throw new ErrorWithStatus({
        message: 'Invalid alert ID format',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }

    const alertObjectId = new ObjectId(alertId)

    const existingAlert = await DatabaseService.alerts.findOne({ _id: alertObjectId })

    if (!existingAlert) {
      throw new ErrorWithStatus({
        message: ALERT_MESSAGES.ALERT_NOT_FOUND,
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    if (existingAlert.status === AlertStatus.Completed) {
      throw new ErrorWithStatus({
        message: 'Alert is already resolved',
        status: HTTP_STATUS.CONFLICT
      })
    }

    const resolved_at = new Date()

    const updateData: any = {
      status: AlertStatus.Completed,
      resolved_at
    }

    if (note !== undefined) {
      updateData['request_details.note'] = note
    }

    const result = await DatabaseService.alerts.findOneAndUpdate(
      { _id: alertObjectId },
      { $set: updateData },
      { returnDocument: 'after' }
    )

    // Check if the update was successful and returned a document
    if (!result) {
      throw new ErrorWithStatus({
        message: 'Failed to resolve alert',
        status: HTTP_STATUS.INTERNAL_SERVER_ERROR
      })
    }

    return result
  }
}

export const alertService = new AlertService()

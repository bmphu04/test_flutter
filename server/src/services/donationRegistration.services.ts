import { ObjectId } from 'mongodb'
import DatabaseService from '~/services/database.services'
import { DonationRegistration } from '~/models/schema/DonationRegistration.schemas'
import { CreateDonationReqBody, UpdateMemberReqBody } from '~/models/request/registationdonation.request'
import { ErrorWithStatus } from '~/models/Errors'
import HTTP_STATUS from '~/constants/httpStatus'
import { DonationResgistrationStatus, MemberStatus } from '~/constants/enums'
import { StaffFinalDecision } from '~/models/schema/donation.schemas'
import { request } from 'http'

class DonationRegistrationService {
  async create(user_id: string, payload: CreateDonationReqBody) {
    if (!ObjectId.isValid(user_id)) {
      throw new ErrorWithStatus({
        message: 'Invalid user_id',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }

    if (!ObjectId.isValid(payload.donation_id)) {
      throw new ErrorWithStatus({
        message: 'Invalid donation_id',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }

    const [donation, user] = await Promise.all([
      DatabaseService.donations.findOne({ _id: new ObjectId(payload.donation_id) }),
      DatabaseService.users.findOne({ _id: new ObjectId(user_id) })
    ])

    if (!donation) {
      throw new ErrorWithStatus({
        message: 'Donation not found',
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    if (!user) {
      throw new ErrorWithStatus({
        message: 'User not found',
        status: HTTP_STATUS.NOT_FOUND
      })
    }
    if (user.last_donation_date) {
      const lastDonation = new Date(user.last_donation_date)
      const now = new Date()

      const diffInMs = now.getTime() - lastDonation.getTime()
      const diffInDays = diffInMs / (1000 * 60 * 60 * 24)

      if (diffInDays < 90) {
        throw new ErrorWithStatus({
          message: 'You must wait at least 3 months before registering again',
          status: HTTP_STATUS.BAD_REQUEST
        })
      }
    }
    const now = new Date()
    const blood_id = new ObjectId()
    const registration_id = new ObjectId()

    const registration: DonationRegistration = {
      _id: registration_id,
      user_id: new ObjectId(user_id),
      name: user.name,
      donation_id: new ObjectId(payload.donation_id),
      blood_id,
      medical_condition: payload.medical_condition,
      expected_quantity: payload.expected_quantity,
      last_donation_date: now,
      status: DonationResgistrationStatus.Pending,
      created_at: now
    }

    const member = {
      _id: new ObjectId(user_id),
      name: user.name,
      blood_id,
      citizen_id: user.citizen_id,
      blood_type: user.blood_type,
      last_donation_date: now,
      medical_condition: payload.medical_condition,
      expected_quantity: payload.expected_quantity,
      final_decided_quantity: 0,

      registered_at: now,
      memberStatus: MemberStatus.Pending,
      staff_final_decision: {
        doctor_note: '',
        blood_pressure_systolic: 0,
        final_decided_quantity: 0,
        blood_pressure_diastolic: 0,
        pulse_rate: 0,
        temperature: 0,
        weight: 0,
        has_recent_illness: false,
        tattoo_or_piercing_within_6_months: false
      }
    }

    await Promise.all([
      DatabaseService.donationRegistrations.insertOne(registration),
      DatabaseService.donations.updateOne({ _id: new ObjectId(payload.donation_id) }, { $push: { members: member } }),
      DatabaseService.users.updateOne(
        { _id: new ObjectId(user_id) },
        {
          $set: {
            last_donation_date: now,
            updated_at: now
          }
        }
      )
    ])

    return registration
  }
  //!------------------------------------------------------------------------------------------------------------|

  async updateMember(donation_id: string, member_id: string, payload: UpdateMemberReqBody) {
    //check đúng objectId
    if (!ObjectId.isValid(donation_id) || !ObjectId.isValid(member_id)) {
      throw new ErrorWithStatus({
        message: 'Invalid donation ID or member ID',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }

    const updateFields: Record<string, unknown> = {}
    let StaffFinalDecision: StaffFinalDecision | undefined // dùng để lưu vào user nếu có staff_final_decision

    if (payload.blood_type !== undefined) {
      updateFields['members.$.blood_type'] = payload.blood_type
    }

    if (payload.last_donation_date !== undefined) {
      updateFields['members.$.last_donation_date'] = new Date(payload.last_donation_date)
    }

    if (payload.medical_condition !== undefined) {
      updateFields['members.$.medical_condition'] = payload.medical_condition
    }

    if (payload.memberStatus !== undefined) {
      updateFields['members.$.memberStatus'] = payload.memberStatus
    }

    //! DANH SÁCH CÁC FIELD BẮT BUỘC KHI CÓ STAFF FINAL DECISION
    const requiredStaffFields: (keyof StaffFinalDecision)[] = [
      'blood_pressure_systolic',
      'blood_pressure_diastolic',
      'pulse_rate',
      'doctor_note',
      'temperature',
      'weight',
      'has_recent_illness',
      'tattoo_or_piercing_within_6_months',
      'final_decided_quantity'
    ]

    //  APPROVED
    if (payload.memberStatus === MemberStatus.Approved) {
      if (!payload.staff_final_decision) {
        throw new ErrorWithStatus({
          message: 'Staff final decision is required when status is Approved',
          status: HTTP_STATUS.BAD_REQUEST
        })
      }

      //! chạy for-in đi qua từng field của requiredStaffFields chứa các key của StaffFinalDecision
      //! nếu thiếu báo thiếu dòng nào
      for (const field of requiredStaffFields) {
        if (payload.staff_final_decision[field] === undefined) {
          throw new ErrorWithStatus({
            message: `Missing field in staff_final_decision: ${field}`,
            status: HTTP_STATUS.BAD_REQUEST
          })
        }
      }

      StaffFinalDecision = {
        ...payload.staff_final_decision
      }

      updateFields['members.$.staff_final_decision'] = StaffFinalDecision
    }

    //  Rejected
    if (payload.memberStatus === MemberStatus.Rejected) {
      if (!payload.staff_final_decision || !payload.staff_final_decision.doctor_note) {
        throw new ErrorWithStatus({
          message: 'Staff final decision must include doctor_note when status is Rejected',
          status: HTTP_STATUS.BAD_REQUEST
        })
      }

      StaffFinalDecision = { ...payload.staff_final_decision }

      updateFields['members.$.staff_final_decision'] = StaffFinalDecision

      if (StaffFinalDecision.final_decided_quantity !== undefined) {
        updateFields['members.$.final_decided_quantity'] = StaffFinalDecision.final_decided_quantity
      }
    }

    
    updateFields['members.$.updated_at'] = new Date()

    const result = await DatabaseService.donations.updateOne(
      {
        _id: new ObjectId(donation_id),
        'members._id': new ObjectId(member_id)
      },
      {
        $set: updateFields
      }
    )

    if (result.modifiedCount === 0) {
      throw new ErrorWithStatus({
        message: 'No member was updated',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }

    const now = new Date()
    const userUpdateFields: Record<string, unknown> = {
      last_donation_date: now,
      updated_at: now
    }

    if (StaffFinalDecision) {
      userUpdateFields['user_condition'] = StaffFinalDecision
    }

    await DatabaseService.users.updateOne(
      { _id: new ObjectId(member_id) },
      {
        $set: userUpdateFields
      }
    )

    return {
      updated_fields: updateFields
    }
  }
  //!------------------------------------------------------------------------------------------------------------|

  async getHistoryByMemberId(member_id: string) {
    if (!ObjectId.isValid(member_id)) {
      throw new ErrorWithStatus({
        message: 'Invalid member_id',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }

    const user = await DatabaseService.users.findOne({ _id: new ObjectId(member_id) })
    if (!user) {
      throw new ErrorWithStatus({
        message: 'Member not found',
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    const registrations = await DatabaseService.donationRegistrations
      .find({ user_id: new ObjectId(member_id) })
      .sort({ created_at: -1 })
      .toArray()

    return registrations
  }
}

export default new DonationRegistrationService()

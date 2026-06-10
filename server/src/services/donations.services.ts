import { ObjectId, ModifyResult } from 'mongodb'
import DatabaseService from '~/services/database.services'
import { DonationStatus, StaffStatus } from '~/constants/enums'
import { Donation } from '~/models/schema/donation.schemas'
import { CreateDonationReqBody } from '~/models/request/donation.requests'
import { ErrorWithStatus } from '~/models/Errors'
import HTTP_STATUS from '~/constants/httpStatus'

class DonationService {
  async createDonationForm(headStaff_id: string, payload: CreateDonationReqBody) {
    if (!ObjectId.isValid(headStaff_id)) throw new Error('Invalid headStaff_id')
    if (!ObjectId.isValid(payload.facility_assignment)) throw new Error('Invalid facility_assignment')

    const head_staff = await DatabaseService.headStaffs.findOne({ _id: new ObjectId(headStaff_id) })
    if (!head_staff) throw new Error('Head staff not found')

    const creator_donation_form = {
      name: head_staff.name,
      email: head_staff.email
    }

    const { appointment_details, facility_assignment, staff_assignment, capacity, notes } = payload

    const donation = new Donation({
      _id: new ObjectId(),
      head_staff_id: new ObjectId(headStaff_id),
      creator_donation_form,
      appointment_details: {
        ...appointment_details,
        date: new Date(appointment_details.date)
      },
      facility_assignment: new ObjectId(facility_assignment),
      capacity: {
        max_count_slot: capacity.max_count_slot
      },
      note: notes ?? '',
      staff_assignment: (staff_assignment || []).map((staff) => ({
        _id: new ObjectId(staff._id),
        status: StaffStatus.Pending,
        note: staff.note ?? ''
      })),
      status: DonationStatus.Pending,
      members: [],
      staff_final_decision: {
        blood_pressure_systolic: 0,
        blood_pressure_diastolic: 0,
        pulse_rate: 0,
        temperature: 0,
        weight: 0,
        has_recent_illness: false,
        tattoo_or_piercing_within_6_months: false
      }
    })

    await DatabaseService.donations.insertOne(donation)
    return donation
  }
  //!==------------------------------------------------------------------------------------------------------

  async getAllDonations() {
    const donations = await DatabaseService.donations.find({}).sort({ 'appointment_details.date': -1 }).toArray()

    return donations
  }
  //!SECTION------------------------------------------------------------------------------------------------------

  async getAllScheduleDate() {
    const donations = await DatabaseService.donations
      .find({ appointment_details: { $exists: true, $ne: undefined } })
      .toArray()

    return donations
  }

  async approveHeadStaff(schedule_id: string, head_staff_id: string) {
    if (!ObjectId.isValid(schedule_id)) throw new Error('Invalid schedule_id')
    if (!ObjectId.isValid(head_staff_id)) throw new Error('Invalid head_staff_id')

    const staff = await DatabaseService.headStaffs.findOne({ _id: new ObjectId(head_staff_id) })
    if (!staff) throw new Error('Head staff not found')

    const updatedResult = await DatabaseService.donations.findOneAndUpdate(
      { _id: new ObjectId(schedule_id) },
      {
        $set: {
          head_staff_id: new ObjectId(head_staff_id),
          'creator_donation_form.name': staff.name,
          'creator_donation_form.email': staff.email
        }
      },
      { returnDocument: 'after' }
    )

    return updatedResult
  }
  //!=------------------------------------------------------------------------------------------------------

  async getDonationById(id: string) {
    if (!ObjectId.isValid(id)) return null

    const donation = await DatabaseService.donations.findOne({ _id: new ObjectId(id) })
    return donation
  }
  //!=------------------------------------------------------------------------------------------------------
  async updateDonationById(id: string, payload: any) {
    if (!ObjectId.isValid(id)) return null
    const donationObjectId = new ObjectId(id)

    const existingDonation = await DatabaseService.donations.findOne({ _id: donationObjectId })
    if (!existingDonation) return null

    const updateData: any = {}

    if (payload.appointment_details) {
      updateData['appointment_details'] = {
        ...payload.appointment_details,
        date: payload.appointment_details.date
          ? new Date(payload.appointment_details.date)
          : existingDonation.appointment_details.date
      }
    }

    if (payload.facility_assignment && ObjectId.isValid(payload.facility_assignment)) {
      updateData['facility_assignment'] = new ObjectId(payload.facility_assignment)
    }

    if (Array.isArray(payload.staff_assignment)) {
      updateData['staff_assignment'] = payload.staff_assignment.map((s: any) => ({
        _id: new ObjectId(s._id),
        status: s.status ?? StaffStatus.Pending,
        note: s.note ?? ''
      }))
    }

    if (payload.capacity?.max_count_slot !== undefined) {
      updateData['capacity.max_count_slot'] = payload.capacity.max_count_slot
    }

    if (payload.note !== undefined) {
      updateData['note'] = payload.note
    }

    updateData['updated_at'] = new Date()

    const result = await DatabaseService.donations.findOneAndUpdate(
      { _id: donationObjectId },
      { $set: updateData },
      { returnDocument: 'after' }
    )

    return result
  }
  //!=------------------------------------------------------------------------------------------------------
  async deleteDonations(schedule_ids: string[]) {
    const validIds = schedule_ids.filter((id) => ObjectId.isValid(id)).map((id) => new ObjectId(id))
    if (validIds.length === 0) return null

    const result = await DatabaseService.donations.deleteMany({ _id: { $in: validIds } })
    return result
  }

  async updateDonationStatus(scheduleIds: string[], status: DonationStatus) {
    const objectIds = scheduleIds.map((id) => new ObjectId(id))

    const result = await DatabaseService.donations.updateMany(
      { _id: { $in: objectIds } },
      {
        $set: {
          status,
          updated_at: new Date()
        }
      }
    )

    return result
  }
  //!=------------------------------------------------------------------------------------------------------

  async updateStaffStatus(donation_id: string, staff_id: string, status: StaffStatus) {
    if (!ObjectId.isValid(donation_id) || !ObjectId.isValid(staff_id)) return null

    const donation = await DatabaseService.donations.findOne({ _id: new ObjectId(donation_id) })
    if (!donation) return null

    const staffIndex = donation.staff_assignment.findIndex((s) => s._id.toString() === staff_id)
    if (staffIndex === -1) return null

    donation.staff_assignment[staffIndex].status = status

    const result = await DatabaseService.donations.findOneAndUpdate(
      { _id: new ObjectId(donation_id) },
      {
        $set: {
          staff_assignment: donation.staff_assignment,
          updated_at: new Date()
        }
      },
      { returnDocument: 'after' }
    )

    return result
  }
  //!=------------------------------------------------------------------------------------------------------
  async updateMemberInfo(memberId: string, donationId: string, payload: any) {
    if (!ObjectId.isValid(memberId) || !ObjectId.isValid(donationId)) return null

    const donation = await DatabaseService.donations.findOne({ _id: new ObjectId(donationId) })
    if (!donation) return null

    const index = donation.members.findIndex((m: any) => m._id.toString() === memberId)
    if (index === -1) return null

    const existingMember = donation.members[index]
    const updatedMember = {
      ...existingMember,
      ...payload,
      last_donation_date: payload.last_donation_date
        ? new Date(payload.last_donation_date)
        : existingMember.last_donation_date
    }

    donation.members[index] = updatedMember

    const result = await DatabaseService.donations.findOneAndUpdate(
      { _id: new ObjectId(donationId) },
      {
        $set: {
          members: donation.members,
          updated_at: new Date()
        }
      },
      { returnDocument: 'after' }
    )

    return result
  }
  //!=------------------------------------------------------------------------------------------------------
  async cancelDonationSchedule(schedule_id: string, cancel_reason?: string) {
    if (!ObjectId.isValid(schedule_id)) {
      throw new ErrorWithStatus({
        message: 'Invalid schedule_id or head_staff_id',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }

    const donation = await DatabaseService.donations.findOne({ _id: new ObjectId(schedule_id) })
    if (!donation) {
      throw new ErrorWithStatus({
        message: 'Donation not found',
        status: HTTP_STATUS.NOT_FOUND
      })
    }

    const result = await DatabaseService.donations.findOneAndUpdate(
      {
        _id: new ObjectId(schedule_id)
      },
      {
        $set: {
          status: DonationStatus.Canceled,
          cancel_reason: cancel_reason || '',
          updated_at: new Date()
        }
      },
      { returnDocument: 'after' }
    )

    return result
  }

  async updateStaffAssignment(id: string, staffAssignment: { _id: string; note?: string }[]) {
    if (!ObjectId.isValid(id)) {
      throw new ErrorWithStatus({
        message: 'Invalid donation ID',
        status: HTTP_STATUS.BAD_REQUEST
      })
    }

    const staff_assignment = staffAssignment.map((staff) => ({
      _id: new ObjectId(staff._id),
      status: StaffStatus.Pending,
      note: staff.note ?? ''
    }))

    const result = await DatabaseService.donations.findOneAndUpdate(
      { _id: new ObjectId(id) },
      {
        $set: {
          staff_assignment,
          updated_at: new Date()
        }
      },
      { returnDocument: 'after' }
    )

    return result
  }

  async getDonationsByDate(date: string) {
    const donations = await DatabaseService.donations
      .find({
        'appointment_details.date': {
          $gte: new Date(date),
          $lt: new Date(new Date(date).getTime() + 24 * 60 * 60 * 1000)
        }
      })
      .toArray();

    return donations;
  }
}

export default new DonationService()

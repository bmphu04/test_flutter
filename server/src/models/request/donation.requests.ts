import { appointmentDetails, Capacity, createrDonationForm, Member, StaffAssignment } from '../schema/donation.schemas'

export interface CreateDonationReqBody {
  appointment_details: appointmentDetails
  facility_assignment: string
  staff_assignment: StaffAssignment[]
  members: Member[]
  capacity: Capacity
  notes?: string
}

export interface ApproveHeadStaffReqBody {
  schedule_id: string
  head_staff_id: string
}

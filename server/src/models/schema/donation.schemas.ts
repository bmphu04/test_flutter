import { ObjectId } from 'mongodb'
import { DonationStatus, MemberStatus, StaffStatus } from '~/constants/enums'

// Enums
export interface appointmentDetails {
  date: Date
  time_in: string
  time_out: string
}
export interface createrDonationForm {
  name: string
  email: string
}
export interface Capacity {
  max_count_slot: number
}

export interface StaffAssignment {
  _id: ObjectId
  status: StaffStatus
  note?: string
}
export interface StaffFinalDecision {
  blood_pressure_systolic: number //huyết áp lên thành động mạch khi co bóp thường là 90-120 mmHg
  blood_pressure_diastolic: number //huyết áp xuống thành động mạch khi tim nghỉ thường là 60-80 mmHg
  pulse_rate: number //nhịp tim
  doctor_note?: string
  temperature: number //nhiệt độ
  weight: number //cân nặng
  has_recent_illness: boolean //bệnh gần đây
  tattoo_or_piercing_within_6_months: boolean //xăm hoặc xỏ khuyên trong 6 tháng
  final_decided_quantity?: number //số lượng máu cuối cùng quyết định được phép hiến
}
export interface Member {
  _id: ObjectId
  name: string
  blood_id: ObjectId
  citizen_id: string
  blood_type: string
  last_donation_date: Date
  medical_condition: string
  expected_quantity: number
  final_decided_quantity: number //số lượng máu cuối cùng quyết định được phép hiến

  memberStatus: MemberStatus
  registered_at: Date
  staff_final_decision?: StaffFinalDecision
}

// Interfaces
export interface DonationType {
  _id: ObjectId
  head_staff_id: ObjectId
  creator_donation_form: createrDonationForm
  appointment_details: appointmentDetails
  facility_assignment: ObjectId
  staff_assignment: StaffAssignment[]
  staff_final_decision: StaffFinalDecision
  capacity: Capacity
  note?: string
  members: Member[]
  status: DonationStatus
}

export class Donation {
  _id: ObjectId
  head_staff_id: ObjectId
  creator_donation_form: createrDonationForm
  appointment_details: appointmentDetails
  facility_assignment: ObjectId
  staff_assignment: StaffAssignment[]
  staff_final_decision: StaffFinalDecision
  capacity: Capacity
  note?: string
  members: Member[]
  status: DonationStatus

  constructor(data: DonationType) {
    this._id = data._id ?? new ObjectId()
    this.head_staff_id = data.head_staff_id
    this.creator_donation_form = data.creator_donation_form
    this.appointment_details = data.appointment_details
    this.facility_assignment = data.facility_assignment
    this.staff_final_decision = data.staff_final_decision
    this.capacity = data.capacity
    this.note = data.note ?? ''
    this.staff_assignment = data.staff_assignment
    this.members = data.members ?? []
    this.status = data.status
  }
}

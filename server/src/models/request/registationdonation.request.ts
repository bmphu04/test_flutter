import { ObjectId } from 'mongodb'
import { StaffFinalDecision } from '../schema/donation.schemas'
import { MemberStatus } from '~/constants/enums'
// requests/donation.request.ts
export interface CreateDonationReqBody {
  donation_id: ObjectId
  medical_condition: string
expected_quantity: number

}

export interface UpdateMemberReqBody {
  blood_type?: string
  last_donation_date?: string
  medical_condition?: string
  expected_quantity?: number
  staff_final_decision?: StaffFinalDecision // optional
  memberStatus?: MemberStatus
  doctor_note?: string // optional,
}

import { ObjectId } from 'mongodb'
import { DonationResgistrationStatus } from '~/constants/enums'

export interface DonationRegistrationType {
  _id?: ObjectId
  user_id: ObjectId
  name: string
  donation_id: ObjectId
  blood_id: ObjectId
  medical_condition: string
  quantity: number
  note?: string
  last_donation_date: Date
  status?: DonationResgistrationStatus
  created_at?: Date
}

export class DonationRegistration {
  _id: ObjectId
  user_id: ObjectId
  name: string
  donation_id: ObjectId
  blood_id: ObjectId
  medical_condition: string
  expected_quantity: number
  note?: string
  last_donation_date: Date
  status: DonationResgistrationStatus
  created_at: Date

  constructor(data: DonationRegistrationType) {
    const now = new Date()

    this._id = data._id ?? new ObjectId()
    this.user_id = data.user_id
    this.name = data.name
    this.donation_id = data.donation_id
    this.blood_id = data.blood_id
    this.medical_condition = data.medical_condition
    this.expected_quantity = data.quantity
    this.note = data.note ?? ''
    this.last_donation_date = data.last_donation_date
    this.status = data.status ?? DonationResgistrationStatus.Pending
    this.created_at = data.created_at ?? now
  }
}

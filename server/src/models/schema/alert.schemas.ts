import { contactOwner } from './facility.schemas'
import { ObjectId } from 'mongodb'
import { AlertStatus, UserRole } from '~/constants/enums'

export interface StaffInfo {
  _id: ObjectId
  full_name: string
  email: string
  role: UserRole
}

export interface MemberInfo {
  _id: ObjectId
  full_name: string
  email: string
  blood_type: string
  phone?: string
}

export interface FacilityInfo {
  _id: ObjectId
  name: string
  contactOwner: {
    name: string
    phone_number: string
  }
}

export interface UnitInfo {
  _id: ObjectId
  quantity: number
  expirationDate: Date
  collectionDate: Date
}

export interface AlertDetails {
  blood_type: string
  quantity: number
  urgency_level: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'STANDARD'
  request_date: Date
  facility: FacilityInfo
  unit_info: UnitInfo
  note?: string
}

export interface AlertType {
  _id?: ObjectId
  staff_info: StaffInfo
  member_info: MemberInfo
  request_details: AlertDetails
  status: AlertStatus
  created_at?: Date
  updated_at?: Date
  resolved_at?: Date | null
}

export class Alert {
  _id: ObjectId
  staff_info: StaffInfo
  member_info: MemberInfo
  request_details: AlertDetails
  status: AlertStatus
  created_at: Date
  updated_at?: Date
  resolved_at?: Date | null

  constructor(data: AlertType) {
    const now = new Date()
    this._id = data._id ?? new ObjectId()
    this.staff_info = data.staff_info
    this.member_info = data.member_info
    this.request_details = data.request_details
    this.status = data.status ?? AlertStatus.Pending
    this.created_at = data.created_at ?? now
    this.updated_at = data.updated_at ?? now
    this.resolved_at = data.resolved_at ?? null
  }
}

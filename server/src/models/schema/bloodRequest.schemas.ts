import { ObjectId } from 'mongodb'
import { BloodRequestStatus } from '~/constants/enums'

export interface BloodRequestType {
  _id?: ObjectId
  required_volume: number
  urgency_level: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'STANDARD'
  expected_time: Date
  additional_info?: string
  created_by?: ObjectId
  status?: BloodRequestStatus
  created_at?: Date
  updated_at?: Date
}

export class BloodRequest {
  _id: ObjectId
  required_volume: number
  urgency_level: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'STANDARD'
  expected_time: Date
  additional_info: string
  created_by?: ObjectId
  status: BloodRequestStatus
  created_at: Date
  updated_at: Date

  constructor(request: BloodRequestType) {
    const now = new Date()
    this._id = request._id ?? new ObjectId()
    this.required_volume = request.required_volume
    this.urgency_level = request.urgency_level
    this.expected_time = request.expected_time
    this.additional_info = request.additional_info ?? ''
    this.created_by = request.created_by
    this.status = request.status ?? BloodRequestStatus.Pending
    this.created_at = request.created_at ?? now
    this.updated_at = request.updated_at ?? now
  }
}

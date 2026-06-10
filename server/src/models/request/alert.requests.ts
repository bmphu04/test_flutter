import { AlertStatus } from './../../constants/enums'
import { BloodRequestStatus } from '~/constants/enums'
import { AlertDetails } from '../schema/alert.schemas'

export interface CreateAlertReqBody {
  staff_citizen_id: string
  member_citizen_id: string
  request_details: AlertDetails
}

export interface UpdateAlertReqBody {
  blood_type: string
  quantity: number
  urgency_level: BloodRequestStatus
  note?: string
  status: AlertStatus
}

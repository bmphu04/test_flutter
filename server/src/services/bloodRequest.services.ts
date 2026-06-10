import { ObjectId } from 'mongodb'
import { BLOOD_REQUEST_MESSAGES } from '~/constants/bloodrequest.message'
import { BloodRequestStatus } from '~/constants/enums'
import HTTP_STATUS from '~/constants/httpStatus'
import { ErrorWithStatus } from '~/models/Errors'
import { CreateBloodRequestBody } from '~/models/requests/bloodRequest.requests'
import { BloodRequest } from '~/models/schema/bloodRequest.schemas'
import DatabaseServices from '~/services/database.services'

type UpperUrgency = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'STANDARD'

class BloodRequestService {
  async createBloodRequest(payload: CreateBloodRequestBody) {
    const now = new Date()
    const urgencyLevel = payload.urgency_level.toUpperCase() as UpperUrgency
    const expected_time = this.calculateExpectedTime(urgencyLevel, now)

    const newBloodRequest = new BloodRequest({
      required_volume: payload.required_volume,
      urgency_level: urgencyLevel,
      expected_time,
      additional_info: payload.additional_info ?? '',
      created_by: payload.created_by ? new ObjectId(payload.created_by) : undefined,
      status: BloodRequestStatus.Pending,
      created_at: now,
      updated_at: now
    })

    const result = await DatabaseServices.blood_requests.insertOne(newBloodRequest)

    return formatBloodRequest({
      ...newBloodRequest,
      _id: result.insertedId
    })
  }

  private calculateExpectedTime(urgency: UpperUrgency, base: Date): Date {
    const HOURS = 60 * 60 * 1000

    switch (urgency) {
      case 'CRITICAL':
        return new Date(base.getTime() + 2 * HOURS)
      case 'HIGH':
        return new Date(base.getTime() + 24 * HOURS)
      case 'MEDIUM':
        return new Date(base.getTime() + 48 * HOURS)
      case 'STANDARD':
        return new Date(base.getTime() + 72 * HOURS)
      default:
        throw new ErrorWithStatus({
          message: BLOOD_REQUEST_MESSAGES.INVALID_URGENCY_LEVEL,
          status: HTTP_STATUS.BAD_REQUEST
        })
    }
  }
}

const formatBloodRequest = (request: BloodRequest & { _id: ObjectId }) => ({
  ...request,
  status: request.status.toUpperCase(),
  urgency_level: request.urgency_level.toUpperCase()
})

export const bloodRequestService = new BloodRequestService()

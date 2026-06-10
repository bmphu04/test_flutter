export const BLOOD_REQUEST_MESSAGES = {
  VOLUME_REQUIRED: 'Vui lòng nhập thể tích máu cần thiết (ml)',
  VOLUME_INVALID: 'Thể tích máu phải là số nguyên ≥ 50 (ml)',

  URGENCY_REQUIRED: 'urgency_level is required',
  URGENCY_INVALID: 'urgency_level must be one of: critical, high, medium, low',
  CREATE_SUCCESS: 'Blood request created successfully',
  ADDITIONAL_INFO_INVALID: 'additional_info must be a string',

  STATUS_INVALID: 'status must be one of: Pending, Approved, Rejected, Completed, Canceled',
  INVALID_URGENCY_LEVEL: 'Invalid urgency level provided. Must be one of: critical, high, medium, low',
  INVALID_CREATED_BY: 'created_by must be a valid MongoDB ObjectId'
}

export const DONATION_MESSAGES = {
  //Facility
  FACILITY_ID_REQUIRED: 'Facility ID is required',
  FACILITY_ID_INVALID: 'Facility ID must be a valid MongoDB ObjectId',
  FACILITY_NOT_FOUND: 'Facility not found',

  //Appointment
  DATE_REQUIRED: 'Appointment date is required',
  DATE_INVALID: 'Appointment date must be a valid ISO8601 datetime string',
  CREATOR_NAME_REQUIRED: 'Creator name is required',
  CREATOR_EMAIL_REQUIRED: 'Creator email is required',
  CREATOR_NAME_MUST_BE_A_STRING: 'Creator name must be a string',
  CREATE_SUCCESSFULLY: 'donation form create successfully',
  GET_ALL_SUCCESSFULLY: 'Get list of successful blood donation schedules',
  APPROVE_HEADSTAFF_SUCCESSFULLY: 'Approve head staff successfully',
  INVALID_EMAIL: 'Invalid email format',
  INVALID_ID: 'Invalid schedule_id',
  NOT_FOUND: 'Schedule not found',
  GET_ONE_SUCCESSFULLY: 'Get schedule successfully',
  UPDATE_SUCCESSFULLY: 'Update successfully',
  UPDATE_FAILED: 'Update failed',
  DELETE_SUCCESSFULLY: 'Delete successfully',
  UPDATE_STATUS_SUCCESSFULLY: 'Update status successfully',
  UPDATE_MEMBER_SUCCESS: 'Update member information successfully',
  MEMBER_NOT_FOUND: 'Member not found in this donation schedule',
  CANCEL_SUCCESS: 'Cancel donation appointment successfully',
  CANCEL_FAILED: 'Failed to cancel donation appointment',
  UNAUTHORIZED_CANCEL: 'You are not authorized to cancel this donation',
  CANCEL_REASON_MUST_BE_STRING: 'Cancel reason must be a string',
  INVALID_STATUS: 'Status must be a non-empty string',
  TIME_IN_REQUIRED: 'Time In is required',
  TIME_IN_INVALID: 'Time In must be in HH:mm format (e.g., 09:00)',

  TIME_OUT_REQUIRED: 'Time Out is required',
  TIME_OUT_INVALID: 'Time Out must be in HH:mm format (e.g., 11:00)',
  TIME_OUT_MUST_BE_AFTER_TIME_IN: 'Time Out must be after Time In',

  //Staff
  STAFF_ASSIGNMENT_MUST_BE_ARRAY: 'Staff assignment must be an array',
  STAFF_ID_REQUIRED: 'Staff ID is required',
  STAFF_ID_INVALID: 'Staff ID must be a string',
  STAFF_ROLE_REQUIRED: 'Staff role is required',
  STAFF_ROLE_INVALID: 'Staff role must be a string',
  STAFF_STATUS_REQUIRED: 'Staff status is required',
  STAFF_STATUS_INVALID: 'Staff status must be one of UNAVAILABLE, READY, PENDING, REJECTED',
  STAFF_NOTE_MUST_BE_STRING: 'Staff note must be a string',
  STAFF_NOTE_REQUIRED_FOR_REJECTED: 'Staff note is required when status is REJECTED',

  //Head Staff
  HEADSTAFF_ID_REQUIRED: 'Head Staff ID is required',
  HEADSTAFF_ID_INVALID: 'Head Staff ID must be a string',

  //Slot
  MAX_SLOT_REQUIRED: 'Max count slot is required',
  MAX_SLOT_INVALID: 'Max count slot must be a positive integer',

  //Notes
  ADDITIONAL_NOTES_MUST_BE_STRING: 'Additional notes must be a string',

  // Members
  MEMBERS_MUST_BE_ARRAY: 'Members must be an array',
  MEMBER_ID_REQUIRED: 'Member ID is required',
  MEMBER_ID_INVALID: 'Member ID must be a string',

  BLOOD_ID_REQUIRED: 'Blood ID is required',
  BLOOD_ID_INVALID: 'Blood ID must be a string',

  CITIZEN_ID_REQUIRED: 'Citizen ID is required',
  CITIZEN_ID_INVALID: 'Citizen ID must be a string',

  BLOOD_TYPE_REQUIRED: 'Blood type is required',
  BLOOD_TYPE_INVALID: 'Blood type must be a string',

  DONATION_TYPE_REQUIRED: 'Donation type is required',
  DONATION_TYPE_INVALID: 'Donation type must be a string',

  LAST_DONATION_DATE_REQUIRED: 'Last donation date is required',
  LAST_DONATION_DATE_INVALID: 'Last donation date must be a valid date in YYYY-MM-DD format',

  MEDICAL_CONDITION_REQUIRED: 'Medical condition is required',
  MEDICAL_CONDITION_INVALID: 'Medical condition must be a string',

  QUANTITY_REQUIRED: 'Quantity is required',
  QUANTITY_INVALID: 'Quantity must be a positive integer',

  MEMBER_NOTE_INVALID: 'Note must be a string',

  MEMBER_STATUS_REQUIRED: 'Status is required',
  MEMBER_STATUS_INVALID: 'Status must be one of DONE, PENDING, CANCELED',

  GET_HISTORY_SUCCESSFULLY: 'Get donation history successfully'
}

export const DONATION_REGISTRATION_MESSAGES = {
  DONATION_ID_REQUIRED: 'Appointment ID is required',
  DONATION_ID_INVALID: 'Appointment ID must be a valid Mongo ID',

  MEDICAL_CONDITION_REQUIRED: 'Medical condition is required',
  MEDICAL_CONDITION_INVALID: 'Medical condition must be a string',

  QUANTITY_REQUIRED: 'Quantity is required',
  QUANTITY_INVALID: 'Quantity must be an integer between 100 and 500',

  NOTE_INVALID: 'Note must be a string',
  BLOOD_TYPE_INVALID: 'Blood type must be a string',
  LAST_DONATION_DATE_INVALID: 'Invalid date format',

  MEMBER_STATUS_INVALID: 'Invalid member status'
} as const

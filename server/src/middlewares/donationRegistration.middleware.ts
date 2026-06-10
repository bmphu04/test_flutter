// middlewares/donationRegistration.middleware.ts
import { checkSchema } from 'express-validator'
import { DONATION_REGISTRATION_MESSAGES } from '~/constants/donationRegistration.message'
import { validate } from '~/utils/validation'

export const donationRegistrationValidator = validate(
  checkSchema(
    {
      donation_id: {
        notEmpty: {
          errorMessage: DONATION_REGISTRATION_MESSAGES.DONATION_ID_REQUIRED
        },
        isMongoId: {
          errorMessage: DONATION_REGISTRATION_MESSAGES.DONATION_ID_INVALID
        }
      },
      medical_condition: {
        notEmpty: {
          errorMessage: DONATION_REGISTRATION_MESSAGES.MEDICAL_CONDITION_REQUIRED
        },
        isString: {
          errorMessage: DONATION_REGISTRATION_MESSAGES.MEDICAL_CONDITION_INVALID
        }
      },
      expected_quantity: {
        notEmpty: {
          errorMessage: DONATION_REGISTRATION_MESSAGES.QUANTITY_REQUIRED
        },
        isInt: {
          options: { min: 100, max: 500 },
          errorMessage: DONATION_REGISTRATION_MESSAGES.QUANTITY_INVALID
        }
      },
      note: {
        optional: true,
        isString: {
          errorMessage: DONATION_REGISTRATION_MESSAGES.NOTE_INVALID
        }
      }
    },
    ['body']
  )
)

export const updateMemberInDonationValidator = validate(
  checkSchema(
    {
      blood_type: {
        optional: true,
        isString: {
          errorMessage: DONATION_REGISTRATION_MESSAGES.BLOOD_TYPE_INVALID
        }
      },
      last_donation_date: {
        optional: true,
        isISO8601: {
          errorMessage: DONATION_REGISTRATION_MESSAGES.LAST_DONATION_DATE_INVALID
        }
      },
      medical_condition: {
        optional: true,
        isString: {
          errorMessage: DONATION_REGISTRATION_MESSAGES.MEDICAL_CONDITION_INVALID
        }
      },

      note: {
        optional: true,
        isString: {
          errorMessage: DONATION_REGISTRATION_MESSAGES.NOTE_INVALID
        }
      },
      memberStatus: {
        optional: true,
        isIn: {
          options: [['PENDING', 'DONE', 'CANCELED', 'REJECTED', 'APPROVED']],
          errorMessage: DONATION_REGISTRATION_MESSAGES.MEMBER_STATUS_INVALID
        }
      },
      staff_final_decision: {
        optional: true,
        custom: {
          options: (value) => typeof value === 'object' && value !== null,
          errorMessage: 'Staff final decision must be a valid object'
        }
      },
      'staff_final_decision.blood_pressure_systolic': {
        optional: true,
        isInt: {
          errorMessage: 'Systolic pressure must be an integer'
        }
      },
      'staff_final_decision.blood_pressure_diastolic': {
        optional: true,
        isInt: {
          errorMessage: 'Diastolic pressure must be an integer'
        }
      },
      'staff_final_decisionl.pulse_rate': {
        optional: true,
        isInt: {
          errorMessage: 'Pulse rate must be an integer'
        }
      },
      'staff_final_decision.temperature': {
        optional: true,
        isFloat: {
          errorMessage: 'Temperature must be a number'
        }
      },
      'staff_final_decision.weight': {
        optional: true,
        isFloat: {
          errorMessage: 'Weight must be a number'
        }
      },
      'staff_final_decision.has_recent_illness': {
        optional: true,
        isBoolean: {
          errorMessage: 'Recent illness must be true or false'
        }
      },
      'staff_final_decision.tattoo_or_piercing_within_6_months': {
        optional: true,
        isBoolean: {
          errorMessage: 'Tattoo/piercing status must be true or false'
        }
      }
    },
    ['body']
  )
)

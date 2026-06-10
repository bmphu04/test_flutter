import { Router } from 'express'
import {
  createDonationController,
  getDonationHistoryByMemberController,
  updateMemberInDonationController
} from '~/controllers/donationRegistration.controllers'
import { filterMiddleware } from '~/middlewares/common.middlewares'
import {
  donationRegistrationValidator,
  updateMemberInDonationValidator
} from '~/middlewares/donationRegistration.middleware'
import { accessTokenValidator } from '~/middlewares/users.middlewares'
import { UpdateMemberReqBody } from '~/models/request/registationdonation.request'
import { WarpAsync } from '~/utils/handlers' // Bạn gọi là WarpAsync, OK luôn

const donationRegistrationRouter = Router()

//!-----------------------------------------------------------------------------------------------------------|
// Tạo đơn đăng ký hiến máu
donationRegistrationRouter.post(
  '/register',
  accessTokenValidator,
  donationRegistrationValidator,
  WarpAsync(createDonationController)
)

donationRegistrationRouter.patch(
  '/update/:donation_id/:member_id',
  accessTokenValidator,
  filterMiddleware<UpdateMemberReqBody>([
    'blood_type',
    'last_donation_date',
    'medical_condition',
    'expected_quantity',
    'memberStatus',
    'staff_final_decision',
    'doctor_note'
  ]),
  updateMemberInDonationValidator,
  WarpAsync(updateMemberInDonationController)
)

donationRegistrationRouter.get(
  '/history/:member_id',
  accessTokenValidator,
  WarpAsync(getDonationHistoryByMemberController)
)

export default donationRegistrationRouter

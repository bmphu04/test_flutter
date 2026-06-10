import { Router } from 'express'
import {
  approveHeadStaffController,
  createDonationController,
  deleteDonationsController,
  getAllDonationDatesController,
  getAllDonationsController,
  getDonationByIdController,
  getDonationsByDateController,
  updateDonationCancelController,
  updateDonationController,
  updateDonationStatusController,
  updateMemberInfoController,
  updateStaffStatusController,
  updateStaffAssignmentController
} from '~/controllers/donations.controllers'
import { hasFacilityId } from '~/middlewares/hasFacilityId.middlewares'
import { createDonationValidator, updateStaffAssignmentValidator } from '~/middlewares/donations.middlewares'
import { accessTokenValidator } from '~/middlewares/users.middlewares'
import { WarpAsync } from '~/utils/handlers'
import { requireRole } from '~/middlewares/requireRole.middlewares'
import { UserRole } from '~/constants/enums'

const donationRouter = Router()

//!-----------------------------------------------------------------------------------------------------
//! CREATE DONATION
donationRouter.post(
  '/create',
  accessTokenValidator,
  requireRole(Number(UserRole.Headstaff)),
  createDonationValidator,
  WarpAsync(createDonationController)
)

//!------------------------------------------------------------------------------------------------------
//! GET ALL DONATION

donationRouter.get(
  '/get',
  accessTokenValidator,
  //requireRole(Number(UserRole.Headstaff), Number(UserRole.Admin), Number(UserRole.Staff)),
  WarpAsync(getAllDonationsController)
)

//!------------------------------------------------------------------------------------------------------
//! GET ALL SCHEDULE DATE TIME IN/OUT
donationRouter.get(
  '/date',
  accessTokenValidator,
  //requireRole(Number(UserRole.Headstaff), Number(UserRole.Admin), Number(UserRole.Staff)),
  WarpAsync(getAllDonationDatesController)
)

//!------------------------------------------------------------------------------------------------------
//! GET DONATION BY DATE
donationRouter.get(
  '/date/:date',
  accessTokenValidator,
  //requireRole(Number(UserRole.Headstaff), Number(UserRole.Admin), Number(UserRole.Staff)),
  WarpAsync(getDonationsByDateController)
)

//!------------------------------------------------------------------------------------------------------
//! Approve head staff for a donation schedule (Admin only)
donationRouter.post(
  '/approveLable',
  accessTokenValidator,
  requireRole(Number(UserRole.Headstaff)),
  WarpAsync(approveHeadStaffController)
)

//!------------------------------------------------------------------------------------------------------
//! get donation by id
donationRouter.get('/get/:id', accessTokenValidator, WarpAsync(getDonationByIdController))

//!------------------------------------------------------------------------------------------------------
//! update donation schedule by id
donationRouter.patch(
  '/update/:id',
  accessTokenValidator,
  requireRole(Number(UserRole.Headstaff)),
  WarpAsync(updateDonationController)
)

//!------------------------------------------------------------------------------------------------------
//! Delete donation schedules
donationRouter.delete(
  '/delete',
  accessTokenValidator,
  requireRole(Number(UserRole.Headstaff)),
  WarpAsync(deleteDonationsController)
)

//!------------------------------------------------------------------------------------------------------
//! Update status donation schedules
donationRouter.patch(
  '/status',
  accessTokenValidator,
  requireRole(Number(UserRole.Headstaff)),
  WarpAsync(updateDonationStatusController)
)

//!------------------------------------------------------------------------------------------------------
//! Update staff status
donationRouter.patch(
  '/staff/status',
  accessTokenValidator,
  requireRole(Number(UserRole.Headstaff), Number(UserRole.Staff)),
  WarpAsync(updateStaffStatusController)
)
donationRouter.post
//!------------------------------------------------------------------------------------------------------
//! Update Member infor
donationRouter.patch(
  '/member/:id',
  accessTokenValidator,
  requireRole(Number(UserRole.Headstaff), Number(UserRole.Staff)),
  WarpAsync(updateMemberInfoController)
)

//!------------------------------------------------------------------------------------------------------
//! Cancle donation schedule by headstaff
donationRouter.patch(
  '/cancel/:id',
  accessTokenValidator,
  requireRole(Number(UserRole.Headstaff)),
  WarpAsync(updateDonationCancelController)
)

//!------------------------------------------------------------------------------------------------------
//! Update staff assignment
donationRouter.patch(
  '/staff-assignment/:id',
  accessTokenValidator,
  requireRole(Number(UserRole.Headstaff)),
  updateStaffAssignmentValidator,
  WarpAsync(updateStaffAssignmentController)
)

export default donationRouter

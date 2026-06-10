import { Request, Response } from 'express'
import { ParamsDictionary } from 'express-serve-static-core'
import { ObjectId } from 'mongodb'
import { DONATION_MESSAGES } from '~/constants/donation.message'
import { DonationStatus, StaffStatus } from '~/constants/enums'
import HTTP_STATUS from '~/constants/httpStatus'
import { ErrorWithStatus } from '~/models/Errors'
import { ApproveHeadStaffReqBody, CreateDonationReqBody } from '~/models/request/donation.requests'
import donationsServices from '~/services/donations.services'

// Create Donation
export const createDonationController = async (
  req: Request<ParamsDictionary, any, CreateDonationReqBody>,
  res: Response
) => {
  const headStaff_id = req.decode_authorization.user_id
  const data = req.body

  const result = await donationsServices.createDonationForm(headStaff_id, data)

  return res.json({
    message: DONATION_MESSAGES.CREATE_SUCCESSFULLY,
    data: result
  })
}

// Get all Donation
export const getAllDonationsController = async (req: Request, res: Response) => {
  const donations = await donationsServices.getAllDonations()

  return res.json({
    message: DONATION_MESSAGES.GET_ALL_SUCCESSFULLY,
    data: donations
  })
}

// Get all schedule date, time in/out
export const getAllDonationDatesController = async (req: Request, res: Response) => {
  const dates = await donationsServices.getAllScheduleDate
  return res.json({
    message: 'Get list of successful dates and times',
    data: dates
  })
}

// Approve schedules for admin
export const approveHeadStaffController = async (
  req: Request<ParamsDictionary, any, ApproveHeadStaffReqBody>,
  res: Response
) => {
  const { schedule_id, head_staff_id } = req.body

  const result = await donationsServices.approveHeadStaff(schedule_id, head_staff_id)

  return res.json({
    message: DONATION_MESSAGES.APPROVE_HEADSTAFF_SUCCESSFULLY,
    data: result
  })
}

// Get Donation by ID
export const getDonationByIdController = async (req: Request, res: Response) => {
  const { id } = req.params

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ message: DONATION_MESSAGES.INVALID_ID })
  }

  const donation = await donationsServices.getDonationById(id)

  if (!donation) {
    return res.status(404).json({ message: DONATION_MESSAGES.NOT_FOUND })
  }

  return res.json({
    message: DONATION_MESSAGES.GET_ONE_SUCCESSFULLY,
    data: donation
  })
}

// Update Donation Schedule
export const updateDonationController = async (req: Request, res: Response) => {
  const { id } = req.params
  const payload = req.body

  if (!ObjectId.isValid(id)) {
    throw new ErrorWithStatus({
      message: DONATION_MESSAGES.INVALID_ID,
      status: HTTP_STATUS.BAD_REQUEST
    })
  }

  const updated = await donationsServices.updateDonationById(id, payload)

  return res.json({
    message: DONATION_MESSAGES.UPDATE_SUCCESSFULLY,
    data: updated
  })
}

// Delete Donation Schedules
export const deleteDonationsController = async (req: Request, res: Response) => {
  const { schedule_ids } = req.body

  if (!Array.isArray(schedule_ids) || schedule_ids.length === 0) {
    return res.status(400).json({
      message: DONATION_MESSAGES.INVALID_ID
    })
  }

  const result = await donationsServices.deleteDonations(schedule_ids)

  return res.json({
    message: DONATION_MESSAGES.DELETE_SUCCESSFULLY
  })
}

// Update Status Donation Schedules
export const updateDonationStatusController = async (req: Request, res: Response) => {
  const { schedule_ids, status } = req.body

  if (!Array.isArray(schedule_ids) || schedule_ids.some((id) => !ObjectId.isValid(id))) {
    throw new ErrorWithStatus({
      message: DONATION_MESSAGES.INVALID_ID,
      status: HTTP_STATUS.BAD_REQUEST
    })
  }

  if (!Object.values(DonationStatus).includes(status)) {
    throw new ErrorWithStatus({
      message: DONATION_MESSAGES.INVALID_STATUS,
      status: HTTP_STATUS.BAD_REQUEST
    })
  }

  const castedStatus = status as DonationStatus

  const result = await donationsServices.updateDonationStatus(schedule_ids, castedStatus)

  return res.json({
    message: DONATION_MESSAGES.UPDATE_STATUS_SUCCESSFULLY,
    modifiedCount: result.modifiedCount
  })
}

// Update Status Staff
export const updateStaffStatusController = async (req: Request, res: Response) => {
  const { donation_id, staff_id, status } = req.body

  if (!ObjectId.isValid(donation_id) || !ObjectId.isValid(staff_id)) {
    return res.status(400).json({ message: 'Invalid ID format' })
  }

  if (!Object.values(StaffStatus).includes(status)) {
    return res.status(400).json({ message: 'Invalid status value' })
  }

  const result = await donationsServices.updateStaffStatus(donation_id, staff_id, status)

  return res.json({
    message: 'Update staff status successfully',
    data: result
  })
}

// Update Member info
export const updateMemberInfoController = async (req: Request, res: Response) => {
  const donationId = req.params.id
  const payload = req.body
  const { member_id } = payload

  if (!ObjectId.isValid(donationId) || !ObjectId.isValid(member_id)) {
    return res.status(400).json({ message: 'Invalid ID format' })
  }

  const result = await donationsServices.updateMemberInfo(member_id, donationId, payload)

  return res.json({
    message: DONATION_MESSAGES.UPDATE_MEMBER_SUCCESS,
    data: result
  })
}

// Cancel Donation Schedule by HeadStaff
export const updateDonationCancelController = async (req: Request, res: Response) => {
  const { id } = req.params
  const { cancel_reason } = req.body

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ message: DONATION_MESSAGES.INVALID_ID })
  }

  if (cancel_reason !== undefined && typeof cancel_reason !== 'string') {
    return res.status(400).json({ message: DONATION_MESSAGES.CANCEL_REASON_MUST_BE_STRING })
  }

  const result = await donationsServices.cancelDonationSchedule(id, cancel_reason)

  return res.json({
    message: DONATION_MESSAGES.CANCEL_SUCCESS,
    data: result
  })
}

// Update Staff Assignment
export const updateStaffAssignmentController = async (req: Request, res: Response) => {
  const { id } = req.params
  const { staff_assignment } = req.body

  if (!ObjectId.isValid(id)) {
    throw new ErrorWithStatus({
      message: DONATION_MESSAGES.INVALID_ID,
      status: HTTP_STATUS.BAD_REQUEST
    })
  }

  const result = await donationsServices.updateStaffAssignment(id, staff_assignment)

  return res.json({
    message: 'Update staff assignment successfully',
    data: result
  })
}

// Get Donations by Date
export const getDonationsByDateController = async (req: Request, res: Response) => {
  const { date } = req.params;

  // Basic date validation
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ message: "Invalid date format. Please use YYYY-MM-DD." });
  }

  const donations = await donationsServices.getDonationsByDate(date);

  if (!donations || donations.length === 0) {
    return res.status(404).json({ message: "No donations found for this date." });
  }

  return res.json({
    message: "Successfully retrieved donations for the specified date.",
    data: donations,
  });
};

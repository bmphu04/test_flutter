import { Request, Response } from 'express'
import { ParamsDictionary } from 'express-serve-static-core'
import { CreateDonationReqBody, UpdateMemberReqBody } from '~/models/request/registationdonation.request'
import donationRegistrationService from '~/services/donationRegistration.services'
import { DONATION_MESSAGES } from '~/constants/donation.message'

export const createDonationController = async (
  req: Request<ParamsDictionary, any, CreateDonationReqBody>,
  res: Response
) => {
  const user_id = req.decode_authorization.user_id
  const result = await donationRegistrationService.create(user_id, req.body)

  return res.json(result)
}

export const updateMemberInDonationController = async (
  req: Request<ParamsDictionary, any, UpdateMemberReqBody>,
  res: Response
) => {
  const { donation_id, member_id } = req.params
  const { body } = req
  const result = await donationRegistrationService.updateMember(donation_id, member_id, body)

  return res.status(200).json({
    message: DONATION_MESSAGES.UPDATE_SUCCESSFULLY,
    data: result
  })
}

export const getDonationHistoryByMemberController = async (req: Request, res: Response) => {
  const { member_id } = req.params
  const result = await donationRegistrationService.getHistoryByMemberId(member_id)
  return res.status(200).json({
    message: DONATION_MESSAGES.GET_HISTORY_SUCCESSFULLY,
    data: result
  })
}

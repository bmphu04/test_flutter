import { Request, Response, NextFunction } from 'express'
import { CreateBloodRequestBody } from '~/models/requests/bloodRequest.requests'
import { bloodRequestService } from '~/services/bloodRequest.services'
import { BLOOD_REQUEST_MESSAGES } from '~/constants/bloodrequest.message'
import { ParamsDictionary } from 'express-serve-static-core'
export const createBloodRequestController = async (
  req: Request<ParamsDictionary, any, CreateBloodRequestBody>,
  res: Response,
  next: NextFunction
) => {
  const result = await bloodRequestService.createBloodRequest(req.body)

  return res.json({
    message: BLOOD_REQUEST_MESSAGES.CREATE_SUCCESS,
    data: result
  })
}

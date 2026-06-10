import { Request, Response, NextFunction } from 'express'
import { alertService } from '~/services/alerts.services'
import { ErrorWithStatus } from '~/models/Errors'
import HTTP_STATUS from '~/constants/httpStatus'
import { CreateAlertReqBody, UpdateAlertReqBody } from '~/models/request/alert.requests'
import { ParamsDictionary } from 'express-serve-static-core'
import { ALERT_MESSAGES } from '~/constants/alert.message'
import { isValidObjectId } from 'mongoose'

// Create Alert
export const createAlertController = async (req: Request<ParamsDictionary, any, CreateAlertReqBody>, res: Response) => {
  const { staff_citizen_id, member_citizen_id, request_details } = req.body

  if (!request_details.unit_info?._id) {
    throw new ErrorWithStatus({
      message: 'unit_info._id is required',
      status: HTTP_STATUS.BAD_REQUEST
    })
  }

  const result = await alertService.createAlert({ staff_citizen_id, member_citizen_id, request_details })

  return res.json({
    message: ALERT_MESSAGES.CREATE_SUCCESSFULLY,
    data: result
  })
}

// Get all Alerts
export const getAllAlertsController = async (req: Request, res: Response) => {
  const result = await alertService.getAllAlerts()

  return res.json({
    message: 'List of all alerts',
    data: result
  })
}

// Get Alert by ID
export const getAlertByIdController = async (req: Request, res: Response) => {
  const alertId = req.params.id
  const result = await alertService.getAlertById(alertId)

  return res.json(result)
}

// Get Alerts by Facility ID
export const getAlertsFacilityIdController = async (req: Request, res: Response) => {
  const facility_Id = req.params.id
  const result = await alertService.getAlertsFacilityId(facility_Id)

  return res.json(result)
}

// Update Alert
export const updateAlertController = async (req: Request<ParamsDictionary, any, UpdateAlertReqBody>, res: Response) => {
  const { id } = req.params
  const { body } = req
  const result = await alertService.updateAlert(id, body)

  return res.json({
    message: ALERT_MESSAGES.UPDATE_SUCCESSFULLY,
    data: result
  })
}

// Delete Alert
export const deleteAlertController = async (req: Request<{ id: string }>, res: Response) => {
  const alertId = req.params.id

  if (!isValidObjectId(alertId)) {
    throw new ErrorWithStatus({
      message: 'Invalid alert ID format',
      status: HTTP_STATUS.BAD_REQUEST
    })
  }

  const result = await alertService.deleteAlert(alertId)

  return res.json({
    message: ALERT_MESSAGES.DELETE_SUCCESSFULLY,
    data: result
  })
}

// Resolve Alert
export const resolveAlertController = async (req: Request<ParamsDictionary, any, { note?: string }>, res: Response) => {
  const { id } = req.params
  const { note } = req.body

  const result = await alertService.resolveAlertById(id, note)

  return res.json({
    message: ALERT_MESSAGES.RESOLVE_SUCCESSFULLY,
    data: result
  })
}

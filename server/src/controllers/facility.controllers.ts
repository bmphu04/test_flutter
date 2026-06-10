import { ParamSchema } from 'express-validator'
import { Request, Response } from 'express'
import { ParamsDictionary } from 'express-serve-static-core' //này copilot ko tự xổ dùng chatgpt
import { FACILITIES_MESSAGES } from '~/constants/facility.message'

import facilityService from '~/services/facility.servies'
import {
  CreateFacilityReqBod,
  FindFacilityByNameReqBod,
  updateFacilityInforReqBody
} from '~/models/request/facility.request'

//!----------------------------------------------------------------------------------------------------------------------------!
export const facilityController = async (req: Request<ParamsDictionary, any, CreateFacilityReqBod>, res: Response) => {
  const result = await facilityService.createFacility(req.body)
  return res.json({ message: FACILITIES_MESSAGES.FACILITY_REGISTER_SUCCESS, result })
}
//!--------------------------------------------------------------------------------------------------------------------------|
export const getAllFacilitiesController = async (req: Request, res: Response) => {
  const result = await facilityService.getall()
  return res.json(result)
}
//!-----------------------------------------------------------------------------------------------------------!
export const getFacilityByIdController = async (req: Request, res: Response) => {
  const { facility_id } = req.params
  const result = await facilityService.getFacilityById(facility_id)
  return res.json(result)
}

//!--------------------------------------------------------------------------------------------------------|
export const getFacilityByNameController = async (
  req: Request<ParamsDictionary, any, FindFacilityByNameReqBod>,
  res: Response
) => {
  const { facility_name } = req.body
  const result = await facilityService.getFacilityByName(facility_name)
  return res.json(result)
}
//!================================================================================================================|
export const DeleteFacilityController = async (req: Request, res: Response) => {
  const { facility_id } = req.params

  const result = await facilityService.deleteFacility(facility_id)
  return res.json({ message: FACILITIES_MESSAGES.DELETE_FACILITY_SUCCESSFULLY })
}
//!_------------------------------------------------------------------------------------------------------------------|
export const updateFacilityInforController = async (
  req: Request<ParamsDictionary, any, updateFacilityInforReqBody>,
  res: Response
) => {
  const { facility_id } = req.params
  const { body } = req
  const result = await facilityService.updateFacility(facility_id, body)
  return res.json({ result })
}

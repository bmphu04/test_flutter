import express from 'express'
import { UserRole } from '~/constants/enums'
import {
  DeleteFacilityController,
  facilityController,
  getAllFacilitiesController,
  getFacilityByIdController,
  getFacilityByNameController,
  updateFacilityInforController
} from '~/controllers/facility.controllers'
import { filterMiddleware } from '~/middlewares/common.middlewares'
import {
  facilityValidator,
  getFacilityByNameValidation,
  updateFacilityInforValidator
} from '~/middlewares/facility.middlewares'
import { requireRole } from '~/middlewares/requireRole.middlewares'
import { accessTokenValidator } from '~/middlewares/users.middlewares'
import { updateFacilityInforReqBody } from '~/models/request/facility.request'

import { WarpAsync } from '~/utils/handlers'

const facilityRouter = express.Router()
//!_--------------------------------------------------------------------------------------------------------------|
facilityRouter.post('/createFacility', accessTokenValidator, facilityValidator, WarpAsync(facilityController))
//!_--------------------------------------------------------------------------------------------------------------|
facilityRouter.get('/getAllFacilities', accessTokenValidator, WarpAsync(getAllFacilitiesController))
//!_--------------------------------------------------------------------------------------------------------------|
facilityRouter.get('/getFacility/:facility_id', accessTokenValidator, WarpAsync(getFacilityByIdController))

facilityRouter.patch(
  '/getFacility/:facility_id',
  accessTokenValidator,
  filterMiddleware<updateFacilityInforReqBody>(['facility_name', 'address', 'description', 'contact_owner']),
  updateFacilityInforValidator,
  WarpAsync(updateFacilityInforController)
)
//!_--------------------------------------------------------------------------------------------------------------|
facilityRouter.get(
  '/getFacilityByName',
  accessTokenValidator,
  getFacilityByNameValidation,
  WarpAsync(getFacilityByNameController)
)
//!_--------------------------------------------------------------------------------------------------------------|
facilityRouter.delete('/deleteFacility/:facility_id', accessTokenValidator, WarpAsync(DeleteFacilityController))
//!_--------------------------------------------------------------------------------------------------------------|
export default facilityRouter

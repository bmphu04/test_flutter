import { Router } from 'express'
import { accessTokenValidator } from '~/middlewares/users.middlewares'
import { alertValidator, resolveAlertValidator, updateAlertValidator } from '~/middlewares/alerts.middlewares'
import {
  createAlertController,
  // deleteAlertController,
  getAlertsFacilityIdController,
  getAlertByIdController,
  getAllAlertsController,
  updateAlertController,
  deleteAlertController,
  resolveAlertController
  // updateAlertController,
  // resolveAlertController
} from '~/controllers/alerts.controllers'
import { hasFacilityId } from '~/middlewares/hasFacilityId.middlewares'
import { WarpAsync } from '~/utils/handlers'
import { requireRole } from '~/middlewares/requireRole.middlewares'
import { UserRole } from '~/constants/enums'
import { updateUnitInventoryReqBody } from '~/models/request/blood.request'
import { filterMiddleware } from '~/middlewares/common.middlewares'
import { UpdateAlertReqBody } from '~/models/request/alert.requests'

const alertsRouter = Router()

//!-------------------------------------------------------------------------------------------------|
//! CREATE ALERT
alertsRouter.post(
  '/create',
  accessTokenValidator,
  // requireRole(Number(UserRole.Headstaff), Number(UserRole.Admin), Number(UserRole.Staff)),
  alertValidator,
  WarpAsync(createAlertController)
)

//!-------------------------------------------------------------------------------------------------|
//! GET ALL ALERTS
alertsRouter.get(
  '/get',
  // accessTokenValidator,
  // requireRole(Number(UserRole.Headstaff), Number(UserRole.Admin), Number(UserRole.Staff)),
  WarpAsync(getAllAlertsController)
)

// //!-------------------------------------------------------------------------------------------------|
// //! GET AlERTS BY ID
alertsRouter.get(
  '/get/:id',
  accessTokenValidator,
  // requireRole(Number(UserRole.Headstaff), Number(UserRole.Admin), Number(UserRole.Staff)),
  WarpAsync(getAlertByIdController)
)

// //!-------------------------------------------------------------------------------------------------|
// //! GET ALERTS BY  factility_ID
alertsRouter.get('/getFacility/:id', accessTokenValidator, WarpAsync(getAlertsFacilityIdController))

// //!-------------------------------------------------------------------------------------------------|
// //! UPDATE ALERT
alertsRouter.patch(
  '/update/:id',
  accessTokenValidator,
  // requireRole(Number(UserRole.Staff)),
  updateAlertValidator,
  WarpAsync(updateAlertController)
)

// //!-------------------------------------------------------------------------------------------------|
// //! DELETE ALERT
alertsRouter.delete('/delete/:id', accessTokenValidator, WarpAsync(deleteAlertController))

// //!-------------------------------------------------------------------------------------------------|
// //! RESOLVE ALERT
alertsRouter.patch('/resolve/:id', accessTokenValidator, resolveAlertValidator, WarpAsync(resolveAlertController))

export default alertsRouter

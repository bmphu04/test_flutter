import express from 'express'
import { access } from 'fs'
import { UserRole } from '~/constants/enums'
import { createBloodRequestController } from '~/controllers/bloodRequest.controllers'
import { createBloodRequestValidator } from '~/middlewares/bloodRequest.middlewares'
import { requireRole } from '~/middlewares/requireRole.middlewares'
import { accessTokenValidator } from '~/middlewares/users.middlewares'
import { WarpAsync } from '~/utils/handlers'

const bloodRequestRouter = express.Router()

bloodRequestRouter.post(
  '/create',
  accessTokenValidator,
  requireRole(Number(UserRole.Staff), Number(UserRole.Headstaff)),
  createBloodRequestValidator,
  WarpAsync(createBloodRequestController)
)

export default bloodRequestRouter

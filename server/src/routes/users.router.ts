import express from 'express'
import { getCitizenIDController, getUserInforBYCitizenIController } from '~/controllers/staffs.controllers'
import { updateMeController } from '~/controllers/users.controllers'
import { getCitizenIDValidator, accessTokenValidator } from '~/middlewares/users.middlewares'
import { WarpAsync } from '~/utils/handlers'
import { Router } from 'express'
import { getDonationHistoryByMemberController } from '~/controllers/donationRegistration.controllers'
const usersRouters2 = Router()

//!-----------------------------------------------------------------------------------------------------------|
usersRouters2.post('/getCitizenID/:user_id', WarpAsync(getCitizenIDController))
//!-----------------------------------------------------------------------------------------------------------|
usersRouters2.post('/getUserInforByCitizenID', getCitizenIDValidator, WarpAsync(getUserInforBYCitizenIController))
//!-----------------------------------------------------------------------------------------------------------|
usersRouters2.put('/users/:id', accessTokenValidator, WarpAsync(updateMeController))
//!-----------------------------------------------------------------------------------------------------------|
usersRouters2.get('/history/:member_id', accessTokenValidator, WarpAsync(getDonationHistoryByMemberController))

export default usersRouters2

import express from 'express'
import {
  getPincodeDetails,
  createOrder,
} from '../controller/checkoutController.js'
import { authMiddleware } from '../middleware/auth.middleware.js'

const router = express.Router()

router.get('/pincode/:pincode', getPincodeDetails)
router.post('/orders', authMiddleware, createOrder)

export default router

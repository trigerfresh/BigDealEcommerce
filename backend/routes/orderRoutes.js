import express from 'express'
import { getUsersOrders } from '../controller/orderController.js'
import { authMiddleware } from '../middleware/auth.middleware.js'

const router = express.Router()

router.get('/userorders', authMiddleware, getUsersOrders)

export default router

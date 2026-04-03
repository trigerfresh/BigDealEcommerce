import express from 'express'
import {
  addToCart,
  getUserCart,
  updateCartQuantity,
  removeCartItem,
} from '../controllers/cartController.js'
import { authMiddleware } from '../middleware/auth.middleware.js'

const router = express.Router()

// 🔒 All routes protected
router.post('/add', authMiddleware, addToCart) // Add item
router.get('/', authMiddleware, getUserCart) // Get user cart
router.put('/update', authMiddleware, updateCartQuantity) // Update quantity
router.delete('/:id', authMiddleware, removeCartItem) // Soft delete

export default router

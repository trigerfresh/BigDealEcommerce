import express from 'express'
import db from '../config/database.js'
import sql from 'mssql'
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

router.delete('/clear', authMiddleware, async (req, res) => {
  try {
    const query = `
      DELETE FROM Cart
      WHERE userid = @userid
    `

    await db.executeNonQuery(query, [
      {
        name: 'userid',
        type: sql.NVarChar,
        value: String(req.user.id),
      },
    ])

    res.json({
      success: true,
      message: 'Cart cleared',
    })
  } catch (err) {
    console.error(err)

    res.status(500).json({
      success: false,
      message: 'Server error',
    })
  }
})

router.delete('/:id', authMiddleware, removeCartItem) // Soft delete

export default router

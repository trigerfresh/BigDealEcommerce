import express from 'express'
import {
  addToWishlist,
  getUserWishlist,
  deleteWishlistItem,
} from '../controller/wishlistController.js'
import { authMiddleware } from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/addwishlist', authMiddleware, addToWishlist)
router.get('/', authMiddleware, getUserWishlist)
router.delete('/:id', authMiddleware, deleteWishlistItem)

export default router

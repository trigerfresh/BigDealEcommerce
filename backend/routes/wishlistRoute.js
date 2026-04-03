import express from 'express'
import {
  addToWishlist,
  getUserWishlist,
  deleteWishlistItem,
} from '../controller/wishlistController.js'
import { authMiddlewareOptional } from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/addwishlist', authMiddlewareOptional, addToWishlist)
router.get('/', authMiddlewareOptional, getUserWishlist)
router.delete('/:id', deleteWishlistItem)

export default router

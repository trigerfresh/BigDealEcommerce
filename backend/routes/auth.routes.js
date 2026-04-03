import express from 'express'
import {
  register,
  login,
  sendOtp,
  resetPasswordWithOtp,
  updateProfile,
  getProfile,
} from '../controller/auth.controller.js'
import { authMiddleware } from '../middleware/auth.middleware.js'
import { upload } from '../middleware/uploads.js'

const router = express.Router()

// Public routes
router.post('/register', register)
router.post('/login', login)
router.put(
  '/update-profile',
  authMiddleware,
  upload.single('picture'),
  updateProfile,
)
router.get('/profile', authMiddleware, getProfile)

router.post('/send-otp', sendOtp)
router.post('/reset-password-otp', resetPasswordWithOtp)

// Protected route
router.get('/profile', authMiddleware, (req, res) => {
  res.json({
    message: 'Protected route',
    user: req.user,
  })
})

export default router

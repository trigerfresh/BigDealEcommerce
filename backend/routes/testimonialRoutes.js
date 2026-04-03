import express from 'express'
import { getTestimonial } from '../controllers/testimonialConroller.js'

const router = express.Router()

router.get('/testimonial', getTestimonial)

export default router

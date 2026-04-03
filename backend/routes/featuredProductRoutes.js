import express from 'express'
import { getFeaturedProducts } from '../controller/featuredProductController.js'

const router = express.Router()

router.get('/featured', getFeaturedProducts)

export default router

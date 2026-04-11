import express from 'express'
import {
  getDealsProduct,
  getDealsProductById,
} from '../controller/dealsProductController.js'

const router = express.Router()

router.get('/deals', getDealsProduct)
router.get('/deals/:id', getDealsProductById)

export default router

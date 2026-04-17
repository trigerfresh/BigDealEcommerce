import express from 'express'
import {
  getSpecialProduct,
  getSpecialProductById,
} from '../controller/specialContorller.js'

const router = express.Router()

router.get('/special', getSpecialProduct)
router.get('/special/:id', getSpecialProductById)

export default router

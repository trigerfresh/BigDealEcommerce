import express from 'express'
import { getProductById } from '../controller/productsController.js'

const router = express.Router()

router.get('/:id', getProductById)

export default router

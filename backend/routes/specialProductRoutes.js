import express from 'express'
import { getSpecialProduct } from '../controller/specialContorller.js'

const router = express.Router()

router.get('/special', getSpecialProduct)

export default router

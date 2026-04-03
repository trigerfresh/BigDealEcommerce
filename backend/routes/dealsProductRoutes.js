import express from 'express'
import { getDealsProducts } from '../controller/dealsProductController.js'

const router = express.Router()

router.get('/deals', getDealsProducts)

export default router

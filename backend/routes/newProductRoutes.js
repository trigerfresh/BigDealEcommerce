import express from 'express'
import { getNewProduct } from '../controller/newProductController.js'

const router = express.Router()

router.get('/newProduct', getNewProduct)

export default router

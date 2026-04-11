import express from 'express'
import {
  getNewProduct,
  getNewProductById,
} from '../controller/newProductController.js'

const router = express.Router()

router.get('/newProduct', getNewProduct)
router.get('/newProduct/:id', getNewProductById)

export default router

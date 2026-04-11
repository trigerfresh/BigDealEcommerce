import express from 'express'
import {
  fetchCategories,
  fetchChildCategoryByName,
  fetchSubCategories,
  fetchSubCategoryByName,
  getProductById,
} from '../controller/categoriesController.js'

const router = express.Router()

router.get('/categories', fetchCategories)
router.get('/subcategories/:name', fetchSubCategories)
router.get('/subcategory/:subcategory_name', fetchSubCategoryByName)

router.get('/childcategory/:subcategory_name', fetchChildCategoryByName)

router.get('/product/:productid', getProductById)
export default router

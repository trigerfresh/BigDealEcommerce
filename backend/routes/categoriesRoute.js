import express from 'express'
import { fetchCategories } from '../controller/categoriesController.js'

const router = express.Router()

router.get('/categories', fetchCategories)

export default router

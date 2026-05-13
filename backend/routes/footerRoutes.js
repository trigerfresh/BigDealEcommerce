import express from 'express'
import { getFooterDetails } from '../controller/footerController.js'

const router = express.Router()

router.get('/footer', getFooterDetails)

export default router

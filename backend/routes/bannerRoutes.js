import express from 'express'
import { fetchBanners } from '../controller/bannerController.js'
import { fetchOfferBanners } from '../controller/offerBannerContoller.js' // ✅ correct import

const router = express.Router()

router.get('/banners', fetchBanners)
router.get('/offer-banners', fetchOfferBanners)
console.log('✅ bannerRoutes loaded')

export default router

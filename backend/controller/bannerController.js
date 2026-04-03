import { getBanners } from '../models/bannerModels.js'

export const fetchBanners = async (req, res) => {
  try {
    const banners = await getBanners()

    const BASE_URL = 'https://orozone.in/uatcms/'

    const updated = banners.map((item) => ({
      ...item,
      image: BASE_URL + item.image,
    }))

    res.json({
      success: true,
      data: updated,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ success: false })
  }
}

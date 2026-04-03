import { getOfferBanners } from '../models/offerBannersModels.js'

export const fetchOfferBanners = async (req, res) => {
  try {
    const banners = await getOfferBanners()
    console.log('🔥 offer banners API HIT')

    const BASE_URL = 'https://orozone.in/uatcms/'

    const updated = banners.map((item) => {
      let imageUrl = null

      if (item.image) {
        const cleanPath = item.image.replace(/^\/+/, '')
        const parts = cleanPath.split('/')
        const fileName = parts.pop()

        imageUrl =
          BASE_URL + parts.join('/') + '/' + encodeURIComponent(fileName)
      }

      return {
        ...item,
        image: imageUrl,
      }
    })

    res.json({
      success: true,
      data: updated,
    })
  } catch (error) {
    console.error(' Controller Error:', error.message)
    res.status(500).json({
      success: false,
      message: 'Server Error',
    })
  }
}

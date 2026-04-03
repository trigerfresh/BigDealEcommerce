import { getSpecialProducts } from '../models/newProductModel.js'

// helper function
const getFullImageUrl = (img) => {
  if (!img) return null
  if (img.startsWith('http')) return img
  return 'http://orozone.in/uatcms/' + img
}

export const getSpecialProduct = async (req, res) => {
  try {
    const products = await getSpecialProducts()

    const BASE_URL = 'http://orozone.in/uatcms/'

    const formattedProducts = products.map((item) => ({
      id: item.id,
      title: item.item_name,

      // ⚠️ check correct column name
      description: item.description || item.product_description,

      price: item.disc_amt || item.selling_price || 0,

      image1: item.image1 ? getFullImageUrl(item.image1) : null,
      image2: item.image2 ? getFullImageUrl(item.image2) : null,
      image3: item.image3 ? getFullImageUrl(item.image3) : null,
      image4: item.image4 ? getFullImageUrl(item.image4) : null,
    }))

    return res.status(200).json({
      success: true,
      data: formattedProducts,
    })
  } catch (error) {
    console.error('Controller Error:', error)
    return res.status(500).json({ success: false })
  }
}

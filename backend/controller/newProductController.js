import { getNewProducts } from '../models/newProductModel.js'

export const getNewProduct = async (req, res) => {
  try {
    const products = await getNewProducts()

    const BASE_URL = 'https://orozone.in/uatcms/'

    const formattedProducts = products.map((item) => {
      const BASE_URL = 'https://orozone.in/uatcms/'

      return {
        id: item.productid,
        title: item.item_name,
        description: item.product_description,
        price: item.disc_amt || item.selling_price || 0,

        image1: item.image1 ? BASE_URL + item.image1 : null,
        image2: item.image2 ? BASE_URL + item.image2 : null,
        image3: item.image3 ? BASE_URL + item.image3 : null,
        image4: item.image4 ? BASE_URL + item.image4 : null,
      }
    })
    return res.status(200).json({
      success: true,
      data: formattedProducts,
    })
  } catch (error) {
    console.error('Controller Error:', error)
    return res.status(500).json({ success: false })
  }
}

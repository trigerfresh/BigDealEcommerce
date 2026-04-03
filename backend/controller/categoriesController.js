import { getCategories } from '../models/categoriesModels.js'

export const fetchCategories = async (req, res) => {
  try {
    const categories = await getCategories()

    const BASE_URL = 'https://orozone.in//uatcms/'

    const updated = categories.map((item) => ({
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

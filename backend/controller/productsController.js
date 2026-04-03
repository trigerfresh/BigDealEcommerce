import db from '../config/database.js'
import sql from 'mssql'

const BASE_URL = 'https://orozone.in/uatcms/'

export const getProductById = async (req, res) => {
  const { id } = req.params

  try {
    const query = `
      SELECT *
      FROM products
      WHERE productid = @id
    `
    const result = await db.executeQuery(query, [
      { name: 'id', type: sql.BigInt, value: id },
    ])

    if (!result || result.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: 'Product not found' })
    }

    const product = result[0]

    // Collect all images dynamically
    const images = []
    for (let i = 1; i <= 12; i++) {
      if (product[`image${i}`]) {
        images.push(BASE_URL + product[`image${i}`])
      }
    }

    return res.status(200).json({
      success: true,
      data: {
        id: product.productid,
        title: product.item_name,
        subtitle: product.subtitle,
        description: product.product_description,
        price: product.disc_amt || product.selling_price || 0,
        size_chart: product.size_chart,
        category: product.category,
        primary_category: product.primary_categories_name,
        subtitle: product.subtitle,
        gender: product.gender,
        brand: product.brand,
        color: product.color,
        weight: product.weight,
        images, // array of all images
        moreinfo_headers: product.moreinfo_headers,
        infoheaders_alias: product.infoheaders_alias,
        bullet_pts: [
          product.bullet_pt1,
          product.bullet_pt2,
          product.bullet_pt3,
          product.bullet_pt4,
          product.bullet_pt5,
          product.bullet_pt6,
        ].filter(Boolean),
      },
    })
  } catch (err) {
    console.error('Error fetching product:', err)
    return res.status(500).json({ success: false, message: 'Server error' })
  }
}

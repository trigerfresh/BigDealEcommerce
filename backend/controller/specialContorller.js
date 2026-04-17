import { getSpecialProducts } from '../models/newProductModel.js'
import db from '../config/database.js'
import sql from 'mssql'

// helper function
// const getFullImageUrl = (img) => {
//   if (!img) return null
//   if (img.startsWith('http')) return img
//   return 'http://orozone.in/uatcms/' + img
// }

export const getSpecialProduct = async (req, res) => {
  try {
    const query = `
      SELECT 
        p.*,
        pdd.sale_price,
        pdd.sku_code,
        pdd.mrp_price,
        pdd.out_of_stock,
        pdd.qty
      FROM products p
      LEFT JOIN product_detail_description pdd
        ON p.productid = pdd.product_id
      WHERE p.special = '1'
    `

    const result = await db.executeQuery(query)

    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No new products found',
      })
    }

    const BASE_URL = 'https://orozone.in/uatcms/'

    const products = result.map((row) => {
      const rawQty = Number(row.qty) || 0

      return {
        ...row,
        image1: row.image1 ? BASE_URL + row.image1 : null,
        image2: row.image2 ? BASE_URL + row.image2 : null,

        sale_price: Number(row.sale_price) || 0,
        mrp_price: Number(row.mrp_price) || 0,
        sku_code: row.sku_code || '',

        out_of_stock: Number(row.out_of_stock) || 0,
        stock_status:
          Number(row.out_of_stock) === 1 ? 'Out of Stock' : 'In Stock',

        quantity: Math.abs(rawQty),
      }
    })

    res.json({
      success: true,
      count: products.length,
      data: products,
    })
  } catch (error) {
    console.error('Controller Error:', error)
    return res.status(500).json({ success: false })
  }
}

export const getSpecialProductById = async (req, res) => {
  try {
    const { id } = req.params

    const BASE_URL = 'https://orozone.in/uatcms/'

    const query = `
    SELECT p.*, pdd.sale_price, pdd.sku_code, 
    pdd.mrp_price, pdd.out_of_stock, pdd.qty 
    FROM products p LEFT JOIN 
    product_detail_description pdd
    ON p.productid = pdd.product_id
    WHERE p.productid = @productid AND p.special = '1'
    `
    const result = await db.executeQuery(query, [
      { name: 'productid', type: sql.Int, value: id },
    ])

    if (result.length === 0) {
      return res.json({ success: false })
    }

    const row = result[0]

    const rawQty = Number(row.qty) || 0

    const product = {
      ...row,

      // ✅ Image fix
      image1: row.image1 ? BASE_URL + row.image1 : null,
      image2: row.image2 ? BASE_URL + row.image2 : null,
      // ✅ Prices
      sale_price: Number(row.sale_price) || 0,
      mrp_price: Number(row.mrp_price) || 0,
      sku_code: row.sku_code || '',

      // ✅ KEEP SAME AS DB (IMPORTANT)
      out_of_stock: Number(row.out_of_stock) || 0, // 0 = in stock, 1 = out of stock

      // ✅ Readable status
      stock_status:
        Number(row.out_of_stock) === 1 ? 'Out of Stock' : 'In Stock',

      // ✅ FIX: Always positive quantity
      quantity: Math.abs(rawQty),
    }

    res.json({ success: true, data: product })
  } catch (err) {
    console.error('Controller error special products.')
    return res.status(500).json({
      success: false,
      message: 'Server error',
    })
  }
}

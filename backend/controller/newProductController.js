import sql from 'mssql'
import db from '../config/database.js'

export const getNewProduct = async (req, res) => {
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
      WHERE p.new_arrival = '1'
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
    return res.status(500).json({
      success: false,
      message: 'Server error',
    })
  }
}

export const getNewProductById = async (req, res) => {
  try {
    const { id } = req.params // ✅ FIXED

    console.log('Product ID:', id) // 🔍 debug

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
      WHERE p.productid = @productid AND p.new_arrival = '1'
    `

    const result = await db.executeQuery(query, [
      { name: 'productid', type: sql.Int, value: id },
    ])

    console.log('DB Result:', result.length) // 🔍 debug

    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found or not new arrival',
      })
    }

    const BASE_URL = 'https://orozone.in/uatcms/'
    const row = result[0]

    const product = {
      ...row,
      image: row.image1 ? BASE_URL + row.image1 : null,
      sale_price: Number(row.sale_price) || 0,
      mrp_price: Number(row.mrp_price) || 0,
      sku_code: row.sku_code || '',
      out_of_stock: Number(row.out_of_stock) || 0,
      stock_status:
        Number(row.out_of_stock) === 1 ? 'Out of Stock' : 'In Stock',
      quantity: Math.abs(Number(row.qty) || 0),
    }

    res.json({ success: true, data: product })
  } catch (error) {
    console.error('Controller Error:', error)
    return res.status(500).json({
      success: false,
      message: 'Server error',
    })
  }
}

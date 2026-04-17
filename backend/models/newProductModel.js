// import database from '../config/db.js'
import db from '../config/database.js'
import sql from 'mssql'

export const getNewProducts = async () => {
  try {
    const { productid } = req.params

    const query = `SELECT 
        p.*,
        pdd.sale_price,
        pdd.sku_code,
        pdd.mrp_price,
        pdd.out_of_stock,
        pdd.qty
      FROM products p
      LEFT JOIN product_detail_description pdd
        ON p.productid = pdd.product_id
      WHERE p.productid = @productid and p.new_arrival = '1'`

    // select * from products where new_arrival = '1'
    // const result = await db.executeQuery(query)

    const result = await db.executeQuery(query, [
      { name: 'productid', type: sql.Int, value: productid },
    ])

    if (result.length === 0) {
      return res.json({ success: false })
    }

    const BASE_URL = 'https://orozone.in/uatcms/'
    const row = result[0]

    const rawQty = Number(row.qty) || 0

    const product = {
      ...row,

      // ✅ Image fix
      image: row.image1 ? BASE_URL + row.image1 : null,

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
  } catch (error) {
    console.error('Model Error : ', error.message)
    throw error
  }
}

export const getSpecialProducts = async () => {
  try {
    const { productid } = req.params

    const query = `SELECT 
        p.*,
        pdd.sale_price,
        pdd.sku_code,
        pdd.mrp_price,
        pdd.out_of_stock,
        pdd.qty
      FROM products p
      LEFT JOIN product_detail_description pdd
        ON p.productid = pdd.product_id
      WHERE p.productid = @productid and p.special = '1'`

    // select * from products where new_arrival = '1'
    // const result = await db.executeQuery(query)

    const result = await db.executeQuery(query, [
      { name: 'productid', type: sql.Int, value: productid },
    ])

    if (result.length === 0) {
      return res.json({ success: false })
    }

    const BASE_URL = 'https://orozone.in/uatcms/'
    const row = result[0]

    const rawQty = Number(row.qty) || 0

    const product = {
      ...row,

      // ✅ Image fix
      image: row.image1 ? BASE_URL + row.image1 : null,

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
  } catch (error) {
    console.error('Model Error : ', error.message)
    throw error
  }
}

export const getFeaturedProduct = async () => {
  try {
    const query = `select * from products where featured = 1`

    const result = await db.executeQuery(query)
    return result
  } catch (err) {
    console.error('Model Error', err.message)
  }
}

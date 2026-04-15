import { getCategories, getSubCategories } from '../models/categoriesModels.js'
import sql from 'mssql'
import db from '../config/database.js'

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

// Sub categories --> Categories table
export const fetchSubCategories = async (req, res) => {
  try {
    const { name } = req.params
    const subcategories = await getSubCategories(name)
    const BASE_URL = 'https://orozone.in//uatcms/'

    const updated = subcategories.map((item) => ({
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

//Sub categories --> Categories table --> subCategories table
export const fetchSubCategoryByName = async (req, res) => {
  try {
    const { subcategory_name } = req.params
    const BASE_URL = 'https://orozone.in//uatcms/'

    // 1️⃣ Fetch subcategories first
    const subcategoryQuery = `
      SELECT 
      a.*, 
      b.category AS main_category
      FROM subcategories a 
      LEFT JOIN categories b 
      ON a.category = b.category_name
      WHERE a.subcategory_name = @subcategory_name
      AND a.active = '0'
      AND a.sow = '1'
      `

    const subResult = await db.executeQuery(subcategoryQuery, [
      { name: 'subcategory_name', type: sql.NVarChar, value: subcategory_name },
    ])

    // If subcategories exist, return them
    if (subResult && subResult.length > 0) {
      const subcategoryItems = subResult.map((item) => ({
        ...item,
        type: 'subcategory',
        image: item.image ? BASE_URL + item.image : '',
      }))
      return res.json({ success: true, data: subcategoryItems })
    }

    // 2️⃣ Fetch products and join with product_detail_description to get mrp_price and out_of_stock
    const productQuery = `
      SELECT 
        p.productid,
        p.item_name,
        p.disc_amt,
        p.new_arrival,
        p.featured,
        p.special,
        p.deals,
        p.category AS subcategory,         
        c.category AS category,           
        p.image1,
        p.category,
        p.quantity_purchase,
        d.mrp_price AS mrp,
        d.out_of_stock
      FROM products p
      LEFT JOIN product_detail_description d
        ON p.productid = d.product_id
      LEFT JOIN categories c
  ON p.category = c.category_name
      WHERE p.category = @category
    `

    const productResult = await db.executeQuery(productQuery, [
      { name: 'category', type: sql.NVarChar, value: subcategory_name },
    ])

    // Map products for response
    const productItems = (productResult || []).map((item) => ({
      ...item,
      type: 'product',
      image: item.image1 ? BASE_URL + item.image1 : '',
      new_arrival: item.new_arrival,
      featured: item.featured,
      special: item.special,
      category: item.category,
      sub_category: item.sub_category,
      deals: item.deals,
      stock_status: item.out_of_stock > 0 ? 'Out of Stock' : 'In Stock',
      stock: item.quantity_purchase || 0,
      mrp: item.mrp || 0,
      out_of_stock: item.out_of_stock || 0,
    }))

    return res.json({ success: true, data: productItems })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: err.message })
  }
}

//Primary → Category → SubCategory → Child Category → Products
export const fetchChildCategoryByName = async (req, res) => {
  try {
    const { subcategory_name } = req.params
    const BASE_URL = 'https://orozone.in//uatcms/'

    // 1️⃣ Fetch the subcategory first
    const subcategoryQuery = `
      SELECT * 
      FROM subcategories
      WHERE subcategory_name = @subcategory_name
        AND active = '0'
        AND sow = '1'
    `
    const subResult = await db.executeQuery(subcategoryQuery, [
      { name: 'subcategory_name', type: sql.NVarChar, value: subcategory_name },
    ])

    if (!subResult || subResult.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: 'Subcategory not found' })
    }

    const subcategory = subResult[0]

    // 2️⃣ Fetch child categories using subcategory.id
    const childQuery = `
      SELECT *
      FROM child_categories
      WHERE subcategory = CAST(@subcategory_id AS NVARCHAR)
        AND active = '0'
        AND sow = '1'
    `
    const childResult = await db.executeQuery(childQuery, [
      { name: 'subcategory_id', type: sql.BigInt, value: subcategory.id },
    ])

    // 3️⃣ If child categories exist → return them
    if (childResult && childResult.length > 0) {
      const childItems = childResult.map((item) => ({
        ...item,
        type: 'child_category',
        image: item.image ? BASE_URL + item.image : '',
      }))
      return res.json({ success: true, data: childItems })
    }

    // 4️⃣ If no child → fetch products using child_category column
    const productQuery = `
      SELECT *
      FROM products
      WHERE child_category = @child_category
        AND active = '0'
    `
    const productResult = await db.executeQuery(productQuery, [
      { name: 'child_category', type: sql.NVarChar, value: subcategory_name },
    ])

    if (productResult && productResult.length > 0) {
      const productItems = productResult.map((item) => ({
        ...item,
        type: 'product',
        image: item.image1 ? BASE_URL + item.image1 : '',
      }))
      return res.json({ success: true, data: productItems })
    }

    // 5️⃣ If no child and no product → return subcategory itself
    const subcategoryItems = subResult.map((item) => ({
      ...item,
      type: 'subcategory',
      image: item.image ? BASE_URL + item.image : '',
    }))
    return res.json({ success: true, data: subcategoryItems })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: err.message })
  }
}

// Product info page : categories -> subcategories
export const getProductById = async (req, res) => {
  try {
    const { productid } = req.params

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
      WHERE p.productid = @productid
    `

    const result = await db.executeQuery(query, [
      { name: 'productid', type: sql.Int, value: productid },
    ])

    if (result.length === 0) {
      return res.json({ success: false })
    }

    const BASE_URL = 'https://orozone.in/uatcms/'
    const row = result[0]

    // ✅ FIX: Convert qty string → number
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
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false })
  }
}

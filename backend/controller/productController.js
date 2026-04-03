// const db = require('../config/database.js')
// const sql = require('mssql')

import db from '../config/database.js'
import sql from 'mssql'

//    GET ALL PRODUCTS WITH DETAILS
export const getAllProductsWithDetails = async (req, res) => {
  try {
    const {
      primary = '',
      category = '',
      subCategory = '',
      childCategory = '',
      page = 1,
      limit = 20,
    } = req.query

    const offset = (page - 1) * limit
    let where = `WHERE p.verified=1 AND p.active='1'`

    const filter = await getCategoryIds({
      primary,
      category,
      subCategory,
      childCategory,
    })

    if (filter) {
      Object.keys(filter).forEach((k) => {
        where += ` AND p.${k}='${filter[k]}'`
      })
    }

    const data = await db.executeQuery(`
      SELECT p.*, pd.description, ps.specification
      FROM products p
      LEFT JOIN productDetailDescription pd ON pd.product_id=p.productid
      LEFT JOIN proSpecification ps ON ps.product_id=p.productid
      ${where}
      ORDER BY p.sortOrder
      OFFSET ${offset} ROWS FETCH NEXT ${limit} ROWS ONLY
    `)

    const count = await db.executeQuery(
      `SELECT COUNT(*) as total FROM products p ${where}`,
    )

    res.json({ page, limit, total: count[0].total, data })
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: 'Server Error' })
  }
}

//    REJECTED PRODUCTS
export const getAllRejectProductsWithDetails = async (req, res) => {
  try {
    const {
      primary = '',
      category = '',
      subCategory = '',
      childCategory = '',
      page = 1,
      limit = 20,
    } = req.query
    const offset = (page - 1) * limit

    let where = `WHERE p.rejected=1 AND p.verified=0`

    const filter = await resolveCategoryFilter({
      primary,
      category,
      subCategory,
      childCategory,
    })
    if (filter === null) return res.json({ page, limit, total: 0, data: [] })
    if (filter) where += filter

    const data = await db.executeQuery(`
      SELECT p.*, pd.description, ps.specification
      FROM products p
      LEFT JOIN productDetailDescription pd ON pd.product_id=p.productid
      LEFT JOIN proSpecification ps ON ps.product_id=p.productid
      ${where}
      ORDER BY p.sortOrder
      OFFSET ${offset} ROWS FETCH NEXT ${limit} ROWS ONLY
    `)

    const totalRes = await db.executeQuery(
      `SELECT COUNT(*) as total FROM products p ${where}`,
    )
    const total = totalRes[0].total

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data,
    })
  } catch (err) {
    console.log(err)
  }
}

//    RESTORE PRODUCTS
export const getAllRestoreProductsWithDetails = async (req, res) => {
  try {
    const {
      primary = '',
      category = '',
      subCategory = '',
      childCategory = '',
      page = 1,
      limit = 20,
    } = req.query
    const offset = (page - 1) * limit

    let where = `WHERE p.active='0'`

    const filter = await resolveCategoryFilter({
      primary,
      category,
      subCategory,
      childCategory,
    })
    if (filter === null) return res.json({ page, limit, total: 0, data: [] })
    if (filter) where += filter

    const data = await db.executeQuery(`
      SELECT p.*, pd.description, ps.specification
      FROM products p
      LEFT JOIN productDetailDescription pd ON pd.product_id=p.productid
      LEFT JOIN proSpecification ps ON ps.product_id=p.productid
      ${where}
      ORDER BY p.sortOrder
      OFFSET ${offset} ROWS FETCH NEXT ${limit} ROWS ONLY
    `)

    const totalRes = await db.executeQuery(
      `SELECT COUNT(*) as total FROM products p ${where}`,
    )

    res.json({
      page,
      limit,
      total: totalRes[0].total,
      totalPages: Math.ceil(totalRes[0].total / limit),
      data,
    })
  } catch (err) {
    console.log(err)
  }
}

//    ADD PRODUCT
export const addNewProductDetails = async (req, res) => {
  try {
    const {
      productName,
      primaryCategory,
      category,
      subCategory,
      childCategory,
    } = req.body

    const counter = await db.executeQuery(`
      UPDATE counters SET seq=seq+1 OUTPUT inserted.seq WHERE name='product_id'
    `)

    const productId = counter[0].seq

    await db.executeQuery(
      `
      INSERT INTO products (productid,itemName,primaryCategoryName,categoryName,subCategoryName,childCategoryName,createdOn,active,verified)
      VALUES (@id,@name,@p,@c,@s,@ch,GETDATE(),'1',0)
    `,
      [
        { name: 'id', type: sql.Int, value: productId },
        { name: 'name', type: sql.VarChar, value: productName },
        { name: 'p', type: sql.VarChar, value: primaryCategory },
        { name: 'c', type: sql.VarChar, value: category },
        { name: 's', type: sql.VarChar, value: subCategory },
        { name: 'ch', type: sql.VarChar, value: childCategory },
      ],
    )

    res.json({ success: true, productId })
  } catch (err) {
    console.log(err)
  }
}

//    PENDING PRODUCTS
export const getPendingProducts = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 20
    const offset = (page - 1) * limit

    const where = `WHERE verified=0 AND rejected=0 AND active='1'`

    const data = await db.executeQuery(`
      SELECT * FROM products
      ${where}
      ORDER BY sortOrder
      OFFSET ${offset} ROWS FETCH NEXT ${limit} ROWS ONLY
    `)

    const totalRes = await db.executeQuery(
      `SELECT COUNT(*) as total FROM products ${where}`,
    )

    res.json({
      page,
      limit,
      total: totalRes[0].total,
      totalPages: Math.ceil(totalRes[0].total / limit),
      data,
    })
  } catch (err) {
    console.log(err)
  }
}

//    PRODUCT EDIT DATA
export const getProductDataForEdit = async (req, res) => {
  try {
    const id = Number(req.query.productid)
    if (!id) return res.status(400).json({ message: 'Invalid ID' })

    const r = await db.executeQuery(
      `SELECT TOP 1 * FROM products WHERE productid=${id}`,
    )
    if (!r[0]) return res.status(404).json({ message: 'Not found' })

    res.json({ success: true, data: r[0] })
  } catch (err) {
    console.log(err)
  }
}

//    IMAGES
export const getAllImagesData = async (req, res) => {
  try {
    const id = Number(req.query.productid)

    const r = await db.executeQuery(`
      SELECT image1,image2,image3,image4,image5,image6,image7
      FROM products WHERE productid=${id}
    `)

    res.json({ success: true, data: r[0] })
  } catch (err) {
    console.log(err)
  }
}

//    META DATA
export const addProductMetaData = async (req, res) => {
  try {
    const { productid, metaData } = req.body

    const metaTitle = metaData.map((i) => i.metaTitle).join(',')
    const metaKeywords = metaData.map((i) => i.metaKeywords).join(',')
    const metaDescription = metaData.map((i) => i.metaDescription).join(',')

    await db.executeQuery(`
      UPDATE products
      SET metaTitle='${metaTitle}',
          metaKeywords='${metaKeywords}',
          metaDescription='${metaDescription}'
      WHERE productid=${productid}
    `)

    res.json({ success: true })
  } catch (err) {
    console.log(err)
  }
}

//    COMMON CATEGORY RESOLVER
export const resolveCategoryFilter = async ({
  primary,
  category,
  subCategory,
  childCategory,
}) => {
  let filter = ''

  if (childCategory) {
    const r = await db.executeQuery(
      `SELECT TOP 1 * FROM childCategories WHERE childCategoryName=@name`,
      [{ name: 'name', type: sql.VarChar, value: childCategory }],
    )
    if (!r[0]) return null

    filter += ` AND p.childCategoryId=${r[0].id}
                AND p.subCategoryId=${r[0].subCategoryId}
                AND p.categoryId=${r[0].categoryId}
                AND p.primaryCategoryId=${r[0].primaryCategoryId}`
  } else if (subCategory) {
    const r = await db.executeQuery(
      `SELECT TOP 1 * FROM subCategories WHERE subCategoryName=@name`,
      [{ name: 'name', type: sql.VarChar, value: subCategory }],
    )
    if (!r[0]) return null

    filter += ` AND p.subCategoryId=${r[0].id}
                AND p.categoryId=${r[0].categoryId}
                AND p.primaryCategoryId=${r[0].primaryCategoryId}`
  } else if (category) {
    const r = await db.executeQuery(
      `SELECT TOP 1 * FROM categories WHERE categoryName=@name`,
      [{ name: 'name', type: sql.VarChar, value: category }],
    )
    if (!r[0]) return null

    filter += ` AND p.categoryId=${r[0].id}
                AND p.primaryCategoryId=${r[0].primaryCategoryId}`
  } else if (primary) {
    const r = await db.executeQuery(
      `SELECT TOP 1 * FROM primaryCategories WHERE primaryCategoriesName=@name`,
      [{ name: 'name', type: sql.VarChar, value: primary }],
    )
    if (!r[0]) return null

    filter += ` AND p.primaryCategoryId=${r[0].id}`
  }

  return filter
}

//    DISCOUNT
export const setProductDiscount = async (req, res) => {
  try {
    const { productid, discStartDate, discEndDate, discType, discAmount } =
      req.body

    await db.executeQuery(`
      UPDATE products
      SET discStartDate='${discStartDate}',
          discEndDate='${discEndDate}',
          discType='${discType}',
          discAmt='${discAmount}'
      WHERE productid=${productid}
    `)

    res.json({ success: true })
  } catch (err) {
    console.log(err)
  }
}

//    DESCRIPTION
export const addProductDescription = async (req, res) => {
  try {
    const { productid, productDescription } = req.body

    await db.executeQuery(`
      UPDATE products
      SET productDescription='${productDescription}'
      WHERE productid=${productid}
    `)

    res.json({ success: true })
  } catch (err) {
    console.log(err)
  }
}

//    PRICE
export const setProductPrice = async (req, res) => {
  try {
    const { productid, data } = req.body

    const counter = await db.executeQuery(`
      UPDATE counters SET seq=seq+1 OUTPUT inserted.seq WHERE name='product_details_id'
    `)

    const id = counter[0].seq

    await db.executeQuery(`
      INSERT INTO productDetails (id,productId,salePrice,mrpPrice,skuCode,avlQty)
      VALUES (${id},${productid},${data.Sale},${data.MRP},'${data.skuCode}',${data.avlQty})
    `)

    res.json({ success: true })
  } catch (err) {
    console.log(err)
  }
}

// //    COMMON HELPERS
// const getCategoryIds = async ({
//   primary,
//   category,
//   subCategory,
//   childCategory,
// }) => {
//   let filter = {};

//   if (childCategory) {
//     const q = `SELECT TOP 1 * FROM childCategories WHERE childCategoryName=@name`;
//     const r = await db.executeQuery(q, [
//       { name: "name", type: sql.VarChar, value: childCategory },
//     ]);
//     if (!r[0]) return null;

//     filter = {
//       childCategoryId: r[0].id,
//       subCategoryId: r[0].subCategoryId,
//       categoryId: r[0].categoryId,
//       primaryCategoryId: r[0].primaryCategoryId,
//     };
//   } else if (subCategory) {
//     const r = await db.executeQuery(
//       `SELECT TOP 1 * FROM subCategories WHERE subCategoryName=@name`,
//       [{ name: "name", type: sql.VarChar, value: subCategory }],
//     );
//     if (!r[0]) return null;

//     filter = {
//       subCategoryId: r[0].id,
//       categoryId: r[0].categoryId,
//       primaryCategoryId: r[0].primaryCategoryId,
//     };
//   } else if (category) {
//     const r = await db.executeQuery(
//       `SELECT TOP 1 * FROM categories WHERE categoryName=@name`,
//       [{ name: "name", type: sql.VarChar, value: category }],
//     );
//     if (!r[0]) return null;

//     filter = {
//       categoryId: r[0].id,
//       primaryCategoryId: r[0].primaryCategoryId,
//     };
//   } else if (primary) {
//     const r = await db.executeQuery(
//       `SELECT TOP 1 * FROM primaryCategories WHERE primaryCategoriesName=@name`,
//       [{ name: "name", type: sql.VarChar, value: primary }],
//     );
//     if (!r[0]) return null;

//     filter = { primaryCategoryId: r[0].id };
//   }

//   return filter;
// };

//    UPDATE PRODUCT

export const updateProductDetails = async (req, res) => {
  try {
    const { productid, productName } = req.body

    await db.executeQuery(
      `
      UPDATE products SET itemName=@name WHERE productid=@id
    `,
      [
        { name: 'id', type: sql.Int, value: productid },
        { name: 'name', type: sql.VarChar, value: productName },
      ],
    )

    res.json({ success: true })
  } catch (err) {
    console.log(err)
  }
}

//    IMAGES

export const uploadImagesOfProduct = async (req, res) => {
  try {
    const { productid } = req.body
    const updates = []

    Object.keys(req.files || {}).forEach((k) => {
      const path = `/assets/img/${req.files[k][0].filename}`
      updates.push(`${k}='${path}'`)
    })

    if (updates.length === 0) return res.json({ success: false })

    await db.executeQuery(
      `UPDATE products SET ${updates.join(',')} WHERE productid=${productid}`,
    )

    res.json({ success: true })
  } catch (err) {
    console.log(err)
  }
}

//    PRICE

//    DELETE / RESTORE
export const deleteProduct = async (req, res) => {
  await db.executeQuery(
    `UPDATE products SET active='0' WHERE productid=${req.query.productId}`,
  )
  res.json({ success: true })
}

export const restoreProduct = async (req, res) => {
  await db.executeQuery(
    `UPDATE products SET active='1' WHERE productid=${req.query.productId}`,
  )
  res.json({ success: true })
}

export const approvedProduct = async (req, res) => {
  await db.executeQuery(
    `UPDATE products SET verified=1,rejected=0 WHERE productid=${req.query.productId}`,
  )
  res.json({ success: true })
}

export const rejectProduct = async (req, res) => {
  await db.executeQuery(
    `UPDATE products SET verified=0,rejected=1 WHERE productid=${req.query.productId}`,
  )
  res.json({ success: true })
}

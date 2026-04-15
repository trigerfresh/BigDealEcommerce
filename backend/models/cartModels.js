import db from '../config/database.js'
import sql from 'mssql'

// ✅ INSERT
export const insertCartItem = async (data) => {
  const getIdQuery = `SELECT ISNULL(MAX(cart_id), 0) + 1 AS nextId FROM Cart`
  const result = await db.executeQuery(getIdQuery)
  const cart_id = result[0].nextId

  const query = `
    INSERT INTO Cart (
      cart_id,
      userid,
      productid,
      product_desc_id,
      quantity,
      unit_price,
      total_price,
      final_amount,
      status,
      created_on
    )
    VALUES (
      @cart_id,
      @userid,
      @productid,
      @product_desc_id,
      @quantity,
      @unit_price,
      @total_price,
      @final_amount,
      'Added',
      GETDATE()
    )
  `

  const params = [
    { name: 'cart_id', type: sql.Int, value: cart_id },
    { name: 'userid', type: sql.NVarChar, value: String(data.userid) },
    { name: 'productid', type: sql.Int, value: data.productid },
    {
      name: 'product_desc_id',
      type: sql.Int,
      value: data.product_desc_id || 0,
    },
    { name: 'quantity', type: sql.Int, value: data.quantity },
    { name: 'unit_price', type: sql.Decimal(10, 2), value: data.unit_price },
    { name: 'total_price', type: sql.Decimal(10, 2), value: data.total_price },
    {
      name: 'final_amount',
      type: sql.Decimal(10, 2),
      value: data.final_amount,
    },
  ]

  return await db.executeNonQuery(query, params)
}

// ✅ GET
export const getCartByUser = async (userid) => {
  const query = `
    SELECT 
      c.cart_id,
      c.userid,
      c.productid,
      c.quantity,
      pd.qty,
      pd.mrp_price,
      c.status,
      p.item_name,
      CONCAT('https://orozone.in/uatcms/', p.image1) AS image1,
      CONCAT('https://orozone.in/uatcms/', p.image2) AS image2
    FROM Cart c
    INNER JOIN Products p ON c.productid = p.productid  -- join on correct column

        LEFT JOIN product_detail_description pd   -- ✅ NEW JOIN
      ON c.productid = pd.product_id

    WHERE c.userid = @userid
      AND c.status IN ('Added', 'Added in cart')
  `

  return await db.executeQuery(query, [
    { name: 'userid', type: sql.NVarChar, value: String(userid) },
  ])
}

// ✅ UPDATE (FIXED)
export const updateCartItem = async (data) => {
  const query = `
    UPDATE Cart
    SET 
      quantity = @quantity,
      unit_price = @unit_price,
      total_price = @total_price,
      final_amount = @final_amount
    WHERE cart_id = @cart_id 
      AND userid = @userid
      AND status IN ('Added', 'Added in cart')
  `

  const params = [
    { name: 'cart_id', type: sql.Int, value: data.cart_id },
    { name: 'userid', type: sql.NVarChar, value: String(data.userid) },
    { name: 'quantity', type: sql.Int, value: data.quantity },
    { name: 'unit_price', type: sql.Decimal(10, 2), value: data.unit_price },
    { name: 'total_price', type: sql.Decimal(10, 2), value: data.total_price },
    {
      name: 'final_amount',
      type: sql.Decimal(10, 2),
      value: data.final_amount,
    },
  ]

  return await db.executeNonQuery(query, params)
}

// ✅ SOFT DELETE (FIXED)
export const softDeleteCartItem = async (cart_id, userid) => {
  const query = `
    UPDATE Cart
    SET 
      status = 'deleted'
    WHERE cart_id = @cart_id AND userid = @userid
  `

  return await db.executeNonQuery(query, [
    { name: 'cart_id', type: sql.Int, value: cart_id },
    { name: 'userid', type: sql.NVarChar, value: String(userid) },
  ])
}

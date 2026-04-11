import {
  insertCartItem,
  getCartByUser,
  updateCartItem,
  softDeleteCartItem,
} from '../models/cartModels.js'
import db from '../config/database.js'
import sql from 'mssql'

export const addToCart = async (req, res) => {
  try {
    const { productid, quantity, unit_price } = req.body
    const userid = req.user.id

    // 🔥 1. GET STOCK (ALWAYS POSITIVE)
    const stockQuery = `
      SELECT qty 
      FROM product_detail_description 
      WHERE product_id = @productid
    `

    console.log(stockQuery)

    const stockResult = await db.executeQuery(stockQuery, [
      { name: 'productid', type: sql.Int, value: productid },
    ])

    if (stockResult.length === 0) {
      return res.status(404).json({ message: 'Product not found' })
    }

    // ✅ FIX: always convert to positive
    const availableStock = Math.max(
      0,
      Math.abs(Number(stockResult[0].qty || 0)),
    )

    if (availableStock < 1) {
      return res.status(400).json({ message: 'Out of stock' })
    }

    // 🔥 2. CHECK CART
    const existingQuery = `
      SELECT * FROM Cart 
      WHERE userid=@userid 
      AND productid=@productid 
      AND status IN ('Added','Added in cart')
    `

    const existing = await db.executeQuery(existingQuery, [
      { name: 'userid', type: sql.NVarChar, value: String(userid) },
      { name: 'productid', type: sql.Int, value: productid },
    ])

    if (existing.length > 0) {
      const newQty = Number(existing[0].quantity) + 1

      await updateCartItem({
        cart_id: existing[0].cart_id,
        userid,
        quantity: newQty,
        unit_price,
        total_price: newQty * unit_price,
        final_amount: newQty * unit_price,
      })
    } else {
      await insertCartItem({
        userid,
        productid,
        quantity: 1,
        unit_price,
        total_price: unit_price,
        final_amount: unit_price,
      })
    }

    // 🔥 3. UPDATE STOCK SAFELY (NEVER GO BELOW 0)
    const updateStockQuery = `
      UPDATE product_detail_description 
      SET qty = CASE 
        WHEN qty > 0 THEN qty - 1 
        ELSE 0 
      END
      WHERE product_id = @productid
    `

    await db.executeNonQuery(updateStockQuery, [
      { name: 'productid', type: sql.Int, value: productid },
    ])

    return res.json({ success: true, message: 'Added to cart' })
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message })
  }
}

// ✅ GET
export const getUserCart = async (req, res) => {
  try {
    const userid = req.user.id
    const items = await getCartByUser(userid)

    res.json({ success: true, data: items })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// ✅ UPDATE
export const updateCartQuantity = async (req, res) => {
  try {
    const { cart_id, quantity, unit_price } = req.body
    const userid = req.user.id

    // 1. GET OLD CART DATA
    const oldCartQuery = `
      SELECT productid, quantity 
      FROM Cart 
      WHERE cart_id = @cart_id AND userid = @userid
    `

    const existing = await db.executeQuery(oldCartQuery, [
      { name: 'cart_id', type: sql.Int, value: cart_id },
      { name: 'userid', type: sql.NVarChar, value: String(userid) },
    ])

    if (existing.length === 0) {
      return res.status(404).json({ message: 'Cart not found' })
    }

    const productid = existing[0].productid
    const oldQty = Number(existing[0].quantity)
    const diff = Number(quantity) - oldQty

    // 2. UPDATE CART
    const total_price = unit_price * quantity

    await updateCartItem({
      cart_id,
      userid,
      quantity,
      unit_price,
      total_price,
      final_amount: total_price,
    })

    // 3. UPDATE STOCK BASED ON DIFF
    if (diff !== 0) {
      const stockQuery = `
        UPDATE product_detail_description
        SET qty = CASE 
          WHEN @diff > 0 THEN qty - @diff
          ELSE qty + ABS(@diff)
        END
        WHERE product_id = @productid
      `

      await db.executeNonQuery(stockQuery, [
        { name: 'diff', type: sql.Int, value: diff },
        { name: 'productid', type: sql.Int, value: productid },
      ])
    }

    return res.json({
      success: true,
      message: 'Cart updated + stock synced',
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// ✅ DELETE
export const removeCartItem = async (req, res) => {
  try {
    const cart_id = req.params.id
    const userid = req.user.id

    // 🔥 1. GET CART ITEM FIRST
    const cartQuery = `
      SELECT productid, quantity 
      FROM Cart 
      WHERE cart_id = @cart_id 
      AND userid = @userid
    `

    const cartItem = await db.executeQuery(cartQuery, [
      { name: 'cart_id', type: sql.Int, value: cart_id },
      { name: 'userid', type: sql.NVarChar, value: String(userid) },
    ])

    if (cartItem.length === 0) {
      return res.status(404).json({ message: 'Cart not found' })
    }

    const { productid, quantity } = cartItem[0]

    // 🔥 2. RESTORE STOCK (IMPORTANT FIX)
    const restoreStockQuery = `
      UPDATE product_detail_description
      SET qty = qty + @quantity
      WHERE product_id = @productid
    `

    await db.executeNonQuery(restoreStockQuery, [
      { name: 'quantity', type: sql.Int, value: quantity },
      { name: 'productid', type: sql.Int, value: productid },
    ])

    // 🔥 3. SOFT DELETE CART
    await softDeleteCartItem(cart_id, userid)

    res.json({
      success: true,
      message: 'Removed & stock restored successfully',
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

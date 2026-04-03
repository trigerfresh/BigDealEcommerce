import {
  insertCartItem,
  getCartByUser,
  updateCartItem,
  softDeleteCartItem,
} from '../models/cartModels.js'

// ✅ ADD
export const addToCart = async (req, res) => {
  try {
    const { productid, quantity, unit_price } = req.body
    const userid = req.user.id

    const total_price = unit_price * quantity
    const final_amount = total_price

    await insertCartItem({
      userid,
      productid,
      quantity,
      unit_price,
      total_price,
      final_amount,
    })

    res.json({ success: true, message: 'Added to cart successfully' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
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

    const total_price = unit_price * quantity
    const final_amount = total_price

    await updateCartItem({
      cart_id,
      userid,
      quantity,
      unit_price,
      total_price,
      final_amount,
    })

    res.json({ success: true, message: 'Cart updated successfully' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// ✅ DELETE
export const removeCartItem = async (req, res) => {
  try {
    const cart_id = req.params.id
    const userid = req.user.id

    await softDeleteCartItem(cart_id, userid)

    res.json({
      success: true,
      message: 'Item removed from cart',
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

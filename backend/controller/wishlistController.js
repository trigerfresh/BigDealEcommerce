import {
  insertWishlistItem,
  getWishlist,
  removeWishlistItem,
} from '../models/wishlistModels.js'

export const addToWishlist = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Please login first',
      })
    }
    const { productid, product_desc_id, quantity, unit_price } = req.body

    const userid = req.user?.id || null
    // const ip_address = req.ip
    // const computer_name = req.headers['user-agent']

    const total_price = unit_price * quantity
    const final_amount = total_price

    const result = await insertWishlistItem({
      userid,
      // ip_address,
      // computer_name,
      productid,
      product_desc_id,
      quantity,
      unit_price,
      total_price,
      final_amount,
    })

    console.log('Wishlist API HIT ✅')
    console.log('USER:', req.user)
    console.log('USER ID:', userid)

    // ✅ DUPLICATE CHECK
    if (result?.[0]?.result === 'EXISTS') {
      return res.json({
        success: false,
        message: 'Already in wishlist',
      })
    }

    // ✅ SUCCESS
    return res.json({
      success: true,
      message: 'Added to wishlist',
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}

export const getUserWishlist = async (req, res) => {
  try {
    // const userid = req.user?.id || null
    // const ip_address = req.ip
    // const computer_name = req.headers['user-agent']

    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: 'Login Required',
      })
    }

    const userid = req.user.id

    const result = await getWishlist({
      userid,
    })

    // ✅ Normalize & clean data before sending
    const formattedData = result.map((item) => ({
      id: item.id,
      productid: item.productid,

      item_name: item.item_name,
      subtitle: item.subtitle,
      product_description: item.product_description,
      image1: item.image1,

      // ✅ IMPORTANT: always send correct values
      quantity: Number(item.quantity) || 0,
      sale_price: Number(item.sale_price) || 0,
      mrp_price: Number(item.mrp_price) || 0,

      // optional (if you still need)
      wishlist_qty: Number(item.wishlist_qty) || 0,
    }))

    return res.json({
      success: true,
      data: formattedData,
    })
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}

export const deleteWishlistItem = async (req, res) => {
  try {
    const id = req.params.id

    await removeWishlistItem(id)

    res.json({ success: true, message: 'Removed from wishlist' })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

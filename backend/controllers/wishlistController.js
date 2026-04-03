import Wishlist from '../modules/wishlist.js'
import Products from '../modules/products.js'
/**
 * Add to Wishlist
 */
export const addToWishlist = async (req, res) => {
  try {
    const { userId, sessionId, productId, ipAddress, location } = req.body

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'ProductId required',
      })
    }

    let query = { productId }

    if (userId) {
      query.userId = userId
    } else if (sessionId) {
      query.sessionId = sessionId
    }

    const existing = await Wishlist.findOne(query)

    if (existing) {
      return res.json({
        success: true,
        message: 'Product already in wishlist',
      })
    }

    const wishlistItem = await Wishlist.create({
      user: userId || undefined,
      sessionId: sessionId || undefined,
      productId,
      ipAddress,
      location,
    })
    res.status(201).json({
      success: true,
      message: 'Added to wishlist',
      data: wishlistItem,
    })
  } catch (error) {
    console.error('Wishlist Error:', error)
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}
/**
 * Get Wishlist
 */
export const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find().populate({
      path: 'productId',
      model: 'Products', // your product model name
      select: 'itemName image1 price',
    })

    res.json({
      success: true,
      data: wishlist,
    })
  } catch (error) {
    console.log('Wishlist Error:', error)
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}
/**
 * Remove Wishlist Item
 */
export const removeWishlistItem = async (req, res) => {
  try {
    const { wishlistId } = req.params

    await Wishlist.findByIdAndDelete(wishlistId)

    res.json({
      success: true,
      message: 'Item removed from wishlist',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

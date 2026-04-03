import mongoose from 'mongoose'

const wishlistSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },

    sessionId: {
      type: String,
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Products', // ⭐ must match model name
      required: true,
    },

    ipAddress: String,
    location: String,
  },
  { timestamps: true },
)

export default mongoose.model('Wishlist', wishlistSchema)

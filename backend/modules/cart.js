import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Register",
      default: null,
    },

    sessionId: {
      type: String,
    },

    productId: {
      type: Number,
      required: true,
    },

    productObjId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Products",
    },

    quantity: {
      type: Number,
      default: 1,
    },

    cgst: {
      type: mongoose.Decimal128,
      default: 0.0,
    },

    sgst: {
      type: mongoose.Decimal128,
      default: 0.0,
    },

    prunitwithoutgst: {
      type: mongoose.Decimal128,
    },

    unitPrice: {
      type: mongoose.Decimal128,
    },

    totalPrice: {
      type: mongoose.Decimal128,
    },

    gstPercentage: {
      type: mongoose.Decimal128,
    },

    shippingPrice: {
      type: mongoose.Decimal128,
      default: 0.0,
    },

    finalAmount: {
      type: mongoose.Decimal128,
    },

    productDescId: Number,

    cartId: Number,

    status: {
      type: String,
      default: "Added",
    },

    orderStatus: {
      type: String,
      default: "added_to_cart",
    },

    ipAddress: String,

    location: String,

    computerName: String,

    gstType: String,

    confirmMobile: String,

    discType: String,

    discAmt: String,

    totalDiscount: String,

    createdOn: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Cart", cartSchema);
// module.exports = mongoose.model("Cart", cartSchema, "cart");

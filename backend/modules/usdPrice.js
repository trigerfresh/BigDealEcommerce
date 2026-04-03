import mongoose from "mongoose";

const usdPriceSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },

    usd_price: {
      type: Number,
      required: true,
    },

    created_by: {
      type: Number,
      default: null,
    },

    created_on: {
      type: Date,
      default: Date.now,
    },

    currency: {
      type: String,
      required: true,
    },

    currency_icon: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: false, // you already store created_on manually
    versionKey: false,
  }
);

export default mongoose.model("UsdPrice", usdPriceSchema, "usdPrice");

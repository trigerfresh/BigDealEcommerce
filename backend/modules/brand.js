import mongoose from "mongoose";
import Counter from "./counter.js";

const BrandSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },

    active: {
      type: String,
      default: "1",
    },

    brand_name: {
      type: String,
      required: true,
      trim: true,
    },

    brand_logo: {
      type: String, // store image path or URL
      default: "",
    },

    brand_banner: {
      type: String, // store image path or URL
      default: "",
    },

    sort_order: {
      type: Number,
      default: 0,
    },

    createdOn: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false, // because you are manually using createdOn
  }
);

// Auto-increment ID before saving
BrandSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "brand_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("Brand", BrandSchema, "brands");

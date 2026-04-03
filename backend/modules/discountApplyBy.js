import mongoose from "mongoose";
const { Schema, model } = mongoose;
import Counter from "./counter.js";

const DiscountApplyBySchema = new mongoose.Schema({
  id: { type: Number, required: true },
  active: { type: String, default: "1" },
  DiscountApplyBy: { type: String, required: true, unique: true },
  createdOn: { type: Date, default: Date.now() },
});

export default mongoose.model(
  "discountApplyBy",
  DiscountApplyBySchema,
  "discountApplyBy"
);

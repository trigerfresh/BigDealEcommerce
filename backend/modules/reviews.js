import mongoose from "mongoose";

import Counter from "./counter.js";

const ReviewsSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  userObjId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "register",
  },
  review: { type: Number, required: true },
  active: { type: String, default: "1" },
  verified: { type: Number, default: 0 },
  rejected: { type: Number, default: 0 },
  productName: { type: String, default: null },
  customerName: { type: String, default: null },
  customerPhoneNo: { type: String, default: null },
  customerMessage: { type: String, default: null },
  createdOn: { type: Date, default: Date.now },
});

// Auto-increment ID before saving
ReviewsSchema.pre("save", async function (next) {
  if (this.id) return next(); // if id already set

  const counter = await Counter.findOneAndUpdate(
    { name: "reviews_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("reviews", ReviewsSchema, "reviews");

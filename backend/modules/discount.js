import mongoose from "mongoose";
import Counter from "./counter.js";

const DiscountSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },

  discountTitle: { type: String, required: true },
  discountCode: { type: String, required: true, unique: true },

  discountType: {
    type: String,
    enum: ["Percentage", "Rs."],
    required: true,
  },

  active: {
    type: String,
    default: "1",
  },

  discountValue: { type: Number, required: true },

  discountApplyBy: {
    type: String,
    required: true,
  },

  discountApplicableOn: { type: String },

  applicableFrom: { type: Date },
  applicableTo: { type: Date },

  applicableLimit: { type: Number },
  applicableUpto: { type: Number },

  footfall: { type: Number, default: "" },
  footfallFrom: { type: Number, default: "" },
  footfallTo: { type: Number, default: "" },

  customerName: { type: String },
  contactNo: { type: String },

  firstVisit: { type: String },

  description: { type: String },

  hide: { type: String, enum: ["Y", "N"], default: "N" },

  createdOn: { type: Date, default: Date.now },
});

// Auto-increment ID before saving
DiscountSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "discount_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("Discount", DiscountSchema, "discount");

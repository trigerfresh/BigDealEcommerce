import mongoose from "mongoose";
import Counter from "./counter.js";

const ProductSuggestionSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },

    product_id: { type: String, required: true },
    product_name: { type: String, required: true },

    suggestion_by: { type: String, required: true },
    mobile_no: { type: String, required: true },
    email_id: { type: String, required: true, lowercase: true },

    suggestion: { type: String, required: true },

    createdOn: { type: Date, default: Date.now },
    active: { type: String, default: "1" },
  },
  { timestamps: true }
);

// Auto-increment ID before saving
ProductSuggestionSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "product_suggestion_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model(
  "ProductSuggestion",
  ProductSuggestionSchema,
  "productSuggestion"
);

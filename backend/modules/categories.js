import mongoose from "mongoose";
const { Schema, model } = mongoose;
import Counter from "./counter.js";

const CategoriesSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  image: { type: String, default: null },
  active: { type: String, default: "1" },
  categoryName: { type: String, default: null },
  sizeChart: { type: String, default: null },
  sortOrder: { type: String, default: null },
  loginReq: { type: String, default: "0" },
  createdOn: { type: Date, default: null },
  createdBy: { type: Number, default: null },
  modifiedOn: { type: Date, default: null },
  modifiedBy: { type: Number, default: null },
  disabledBy: { type: Number, default: null },
  disabledOn: { type: Date, default: null },
  branchId: { type: Number, default: null },
  companyId: { type: Number, default: null },
  productWeight: { type: String, default: null },
  primaryCategoryname: { type: String, default: null },
  primaryCategoryId: {
    type: mongoose.Schema.Types.ObjectId, // or mongoose.Schema.Types.ObjectId if your _id is ObjectId
    required: true,
    ref: "primaryCategories", // adjust to your primary model name
  },
});

// Auto-increment ID before saving
CategoriesSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "category_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("categories", CategoriesSchema, "categories");

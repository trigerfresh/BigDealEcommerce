import mongoose from "mongoose";
import Counter from "./counter.js";

const childCategorySchema = new mongoose.Schema({
  id: { type: Number },
  description: { type: String, default: "" },
  image: { type: String, default: "assets/img/no-image.png" },
  active: { type: String, default: "0" },
  sow: { type: String, default: "1" },
  childCategoryName: { type: String, required: true }, // e.g., "Class 10 Grammar", "Advanced Vocabulary"
  renderingImg: { type: String, default: "" },
  sortOrder: { type: String, default: "0" },
  loginReq: { type: String, default: "0" },
  homePage: { type: String, default: "0" },

  // Reference to SubCategory
  subCategoryname: { type: String, default: null },
  subCategoryId: {
    type: mongoose.Schema.Types.ObjectId, // match with SubCategory _id type
    required: true,
    ref: "subcategories",
  },
  // Optionally also reference primary for faster queries
  categoryName: { type: String, default: null },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "categories",
  },
  // Optionally also reference primary for faster queries
  primaryCategoryname: { type: String, default: null },
  primaryCategoryId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "primaryCategories",
  },

  // Audit fields (same as above)
  createdOn: { type: Date, default: Date.now },
  createdBy: { type: Number, default: 1 },
  modifiedOn: { type: Date, default: Date.now },
  modifiedBy: { type: Number, default: 1 },
  disabledBy: { type: Number, default: null },
  disabledOn: { type: Date, default: null },

  branchId: { type: Number, default: 1 },
  companyId: { type: Number, default: 1 },
});

// Auto-increment ID before saving
childCategorySchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "childcategory_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model(
  "childCategories",
  childCategorySchema,
  "childCategories"
);

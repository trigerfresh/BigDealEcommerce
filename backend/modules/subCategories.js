import mongoose from "mongoose";
import Counter from "./counter.js";

const subCategorySchema = new mongoose.Schema(
  {
    id: { type: Number },
    description: { type: String, default: "" },
    image: { type: String, default: "assets/img/no-image.png" },
    active: { type: String, default: "0" }, // "0" or "1"
    sow: { type: String, default: "1" },
    subCategoryName: { type: String, required: true }, // e.g., "Grammar", "Literature"
    renderingImg: { type: String, default: "" },
    sortOrder: { type: String, default: "0" },
    loginReq: { type: String, default: "0" },
    homePage: { type: String, default: "0" },
    categoryName: { type: String, default: null },
    // Reference to Primary Category
    categoryId: {
      type: mongoose.Schema.Types.ObjectId, // or mongoose.Schema.Types.ObjectId if your _id is ObjectId
      required: true,
      ref: "categories", // adjust to your primary model name
    },

    primaryCategoryname: { type: String, default: null },

    primaryCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "primaryCategories",
    },

    // Audit fields
    createdOn: { type: Date, default: Date.now },
    createdBy: { type: Number, default: 1 },
    modifiedOn: { type: Date, default: Date.now },
    modifiedBy: { type: Number, default: 1 },
    disabledBy: { type: Number, default: null },
    disabledOn: { type: Date, default: null },

    branchId: { type: Number, default: 1 },
    companyId: { type: Number, default: 1 },
  },
  { collection: "subcategories" }
);

// Auto-increment ID before saving
subCategorySchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "subcategory_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model(
  "subcategories",
  subCategorySchema,
  "subcategories"
);

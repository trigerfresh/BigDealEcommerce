import mongoose from "mongoose";
import Counter from "./counter.js";
const { Schema } = mongoose;

const PrimaryCategorySchema = new Schema(
  {
    id: { type: Number, required: true, unique: true },
    description: { type: String, default: "" },

    image: { type: String, default: "assets/img/no-image.png" },

    active: { type: String, default: "1" },

    sow: { type: String, default: "1" },

    primaryCategoriesName: { type: String, required: true },

    renderingImg: { type: String, default: "" },

    sortOrder: { type: String, default: "0" },

    loginReq: { type: String, default: "0" },

    createdOn: { type: Date, default: Date.now },

    createdBy: { type: Number, default: 1 },

    modifiedOn: { type: Date, default: Date.now },

    modifiedBy: { type: Number, default: 1 },

    disabledBy: { type: Number, default: null },

    disabledOn: { type: Date, default: null },

    branchId: { type: Number, default: 1 },

    companyId: { type: Number, default: 1 },

    homePage: { type: String, default: "0" },
  },
  { timestamps: false, versionKey: false },
);

// Auto-increment ID before saving
PrimaryCategorySchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "primarycategory_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model(
  "primaryCategories",
  PrimaryCategorySchema,
  "primaryCategories",
);

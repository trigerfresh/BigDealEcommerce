import mongoose from "mongoose";
import Counter from "./counter.js";

const { Schema, model } = mongoose;

const BannerSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    title: { type: String, default: null },
    image: { type: String, default: null },
    active: { type: String, default: "1" },
    url: { type: String, default: null },
    createdBy: { type: Number, default: null },
    createdOn: { type: Date },
    sortOrder: { type: Number, default: null },
    pageType: { type: [String], default: null },
    titleOnBanner: { type: String, default: null },
    modifiedBy: { type: String, default: null },
    modifiedOn: { type: Date },
    disabledBy: { type: String, default: null },
    disabledOn: { type: Date },
    branchId: { type: String, default: null },
    companyId: { type: String, default: null },
  },
  {
    timestamps: false, // using custom createdOn / modifiedOn
    versionKey: false,
  },
  { collection: "banners" }
);

// Auto-increment ID before saving
BannerSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "banner_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("banner", BannerSchema, "banners");

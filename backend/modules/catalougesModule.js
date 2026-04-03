import mongoose from "mongoose";
import Counter from "./counter.js";

const CatalogueSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    sellerName: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    imagepath: {
      type: String,
      required: true,
    },

    active: {
      type: String,
      default: "1",
    },

    createdOn: {
      type: Date,
      default: Date.now,
    },

    branchId: {
      type: Number,
      required: true,
    },

    companyId: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
  { collection: "catalogue" }
);

CatalogueSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "catalogue_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("catalogue", CatalogueSchema, "catalogue");

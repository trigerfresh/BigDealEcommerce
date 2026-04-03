import mongoose from "mongoose";
import Counter from "./counter.js";

const staticPagesSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String, // contains HTML
      required: true,
    },

    active: {
      type: String,
      enum: ["0", "1"],
      default: "1",
    },

    pageType: {
      type: String,
      required: true,
      trim: true,
    },

    createdBy: {
      type: String,
      default: null,
    },

    createdOn: {
      type: Date,
      default: Date.now,
    },

    modifiedBy: {
      type: String,
      default: null,
    },

    modifiedOn: {
      type: Date,
      default: null,
    },

    disabledBy: {
      type: String,
      default: null,
    },

    disabledOn: {
      type: Date,
      default: null,
    },
  },
  { timestamps: false }, // you already manage dates manually
  { collection: "staticPages" }
);

// Auto-increment ID before saving
staticPagesSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "static_pages_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("staticPages", staticPagesSchema, "staticPages");

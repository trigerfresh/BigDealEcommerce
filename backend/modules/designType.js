import mongoose from "mongoose";
import Counter from "./counter.js";

const DesignTypeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    name: {
      type: String,
      required: true,
      trim: true,
    },

    hsnCode: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },

    groupName: {
      type: String,
      required: true,
      trim: true,
    },

    sortOrder: {
      type: Number,
      default: 0,
    },

    active: {
      type: String,
      default: "1",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    modifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true },
  { collection: "designType" }
);

// Auto-increment ID before saving
DesignTypeSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "designtype_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("designType", DesignTypeSchema, "designType");

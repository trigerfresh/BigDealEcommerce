import mongoose from "mongoose";
import Counter from "./counter.js";

const WarehouseSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true },

    warehouse_name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    contact_name: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    pincode: {
      type: String,
      required: true,
      match: /^[0-9]{6}$/,
    },

    gst_no: {
      type: String,
      default: null,
      uppercase: true,
      trim: true,
    },

    support_email: {
      type: String,
      lowercase: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },

    support_phone: {
      type: String,
      match: /^[0-9]{10}$/,
    },

    active: {
      type: String,
      default: "1",
    },

    createdOn: {
      type: Date,
      default: Date.now,
    },
  },
  { versionKey: false }
);

/* 🔁 Auto Increment ID */
WarehouseSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "warehouse_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("warehouse", WarehouseSchema, "warehouse");

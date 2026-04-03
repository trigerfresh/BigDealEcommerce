import mongoose from "mongoose";

import Counter from "./counter.js";

const contactUsSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  userObjId: {
    type: mongoose.Schema.Types.ObjectId, // match with SubCategory _id type
    required: true,
    ref: "register",
  },
  active: { type: String, default: "1" },
  subject: { type: String, default: null },
  customerName: { type: String, default: null },
  customerEmail: { type: String, default: null },
  customerPhoneNo: { type: String, default: null },
  customerMessage: { type: String, default: null },
  createdOn: { type: Date, default: Date.now },
});

// Auto-increment ID before saving
contactUsSchema.pre("save", async function (next) {
  if (this.id) return next(); // if id already set

  const counter = await Counter.findOneAndUpdate(
    { name: "contact_us_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("contactUs", contactUsSchema, "contactUs");

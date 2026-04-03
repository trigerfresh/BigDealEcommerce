import mongoose from "mongoose";
const { Schema, model } = mongoose;
import Counter from "./counter.js";

const ProSpecificationSchema = new mongoose.Schema(
  {
    id: { type: Number },
    productid: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "products",
    },
    active: { type: String, default: "1" },
    labelName: { type: [String], default: "" },
    labelValue: { type: [String], default: "" },
  },
  { collection: "proSpecification" },
);

ProSpecificationSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "pro_specifications_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model(
  "proSpecification",
  ProSpecificationSchema,
  "proSpecification",
);

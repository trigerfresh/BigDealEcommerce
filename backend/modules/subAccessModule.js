import mongoose from "mongoose";
import Counter from "./counter.js";

const SubModuleSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  module_id: { type: Number, required: true },
  parent_id: { type: Number, default: null },
  submodule_name: { type: String, required: true },
  submodule_url: { type: String, required: true },

  sort_order: { type: Number, required: true },
  active: { type: Number, required: true },
});

// Auto-increment ID before saving
SubModuleSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "sub_modules_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("SubModule", SubModuleSchema, "subModules");

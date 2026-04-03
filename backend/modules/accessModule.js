import mongoose from "mongoose";
import Counter from "./counter.js";

const ModuleSchema = new mongoose.Schema({
  active: { type: Number, default: 1 },
  module_id: { type: Number, required: true },
  module_name: { type: String, required: true },
  module_url: { type: String, required: true },
  module_icon: { type: String, required: true },
  sort_order: { type: Number, required: true },
  alias: { type: String, default: "" },
});

// Auto-increment ID before saving
ModuleSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "modules_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("ModuleSchema", ModuleSchema, "modules");

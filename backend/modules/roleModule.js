import mongoose from "mongoose";
import Counter from "./counter.js";

const roleModuleSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },

    role: {
      type: String,
      default: "",
    },

    modules: {
      type: [Number],
      default: [],
    },

    submodules: {
      type: [Number],
      default: [],
    },
  },
  {
    timestamps: false,
  },
);

// Auto-increment ID before saving
roleModuleSchema.pre("save", async function (next) {
  if (this.id) return next(); // if id already set

  const counter = await Counter.findOneAndUpdate(
    { name: "role_module_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("roleModule", roleModuleSchema, "roleModule");

import mongoose from "mongoose";
import Counter from "./counter.js";

const RoleModuleAccessSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    role: {
      type: String,
      default: "",
    },
    segment: {
      type: String,
      default: null,
    },

    main_module: {
      type: String,
      default: null,
    },

    module_id: {
      type: Number,
      required: true,
      index: true,
    },

    submodule_id: {
      type: Number,
      required: true,
      index: true,
    },

    add_access: {
      type: Number, // 0 or 1
      default: 0,
    },

    edit_access: {
      type: Number, // 0 or 1
      default: 0,
    },

    delete_access: {
      type: Number, // 0 or 1
      default: 0,
    },

    export_access: {
      type: Number, // 0 or 1
      default: 0,
    },

    print_access: {
      type: Number, // 0 or 1
      default: 0,
    },

    other_access: {
      type: String,
      default: null,
    },

    active: {
      type: Number, // 0 = inactive, 1 = active
      default: 1,
      index: true,
    },

    child_modules: {
      type: Array, // or [Number] if it stores IDs
      default: null,
    },
  },
  {
    timestamps: true,
    collection: "roleAccess",
  },
);

// Auto-increment ID before saving
RoleModuleAccessSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "role_access_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model(
  "roleAccess",
  RoleModuleAccessSchema,
  "roleAccess",
);

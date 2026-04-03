import mongoose from "mongoose";
import Counter from "./counter.js";

const UserModuleAccessSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },

    user_id: {
      type: Number,
      required: true,
      index: true,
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
    collection: "userAccess",
  },
);

// Auto-increment ID before saving
UserModuleAccessSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "user_access_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model(
  "userAccess",
  UserModuleAccessSchema,
  "userAccess",
);

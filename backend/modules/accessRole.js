import mongoose from "mongoose";
import Counter from "./counter.js";

/* ---------------- Sub Module ---------------- */
const subModuleSchema = new mongoose.Schema(
  {
    subModuleName: { type: String, default: "" },
    active: { type: Boolean, default: false },
    permissions: {
      add: { type: Boolean, default: false },
      edit: { type: Boolean, default: false },
      delete: { type: Boolean, default: false },
      print: { type: Boolean, default: false },
      export: { type: Boolean, default: false },
    },
  },
  { _id: false }
);

/* ---------------- Module ---------------- */
const ModuleSchema = new mongoose.Schema(
  {
    active: { type: Boolean, default: true },
    accessPages: [subModuleSchema],
  },
  { _id: false }
);

/* ---------------- Access Role ---------------- */
const AccessRoleSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    role: { type: String, required: true },
    active: { type: Boolean, default: true },

    inventory: ModuleSchema,
    order_summary: ModuleSchema,

    masters: ModuleSchema,
    ecommerce: ModuleSchema,
    setting: ModuleSchema,
    user: ModuleSchema,

    createdOn: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

/* ---------------- Auto Increment ---------------- */
AccessRoleSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "access_role_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

/* ---------------- Export ---------------- */
export default mongoose.model("AccessRole", AccessRoleSchema, "accessRoles");

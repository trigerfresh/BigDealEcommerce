import mongoose from "mongoose";
import Counter from "./counter.js";

const SubModuleSchema = new mongoose.Schema(
  {
    pageName: { type: String, required: true },
    dataValue: { type: String, required: true },
    active: { type: Boolean, default: true },
    permissions: {
      add: { type: Boolean, default: true },
      edit: { type: Boolean, default: true },
      delete: { type: Boolean, default: true },
      print: { type: Boolean, default: true },
      export: { type: Boolean, default: true },
    },
  },
  { _id: false },
);

const ModuleSchema = new mongoose.Schema(
  {
    headerName: { type: String, required: true },
    dataValue: { type: String, required: true },
    active: { type: Boolean, default: true },
    accessPages: [SubModuleSchema],
  },
  { _id: false },
);

const UserAccessModuleSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    userObjId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "users",
    },
    active: { type: Boolean, default: true },
    headers: [ModuleSchema],
    createdOn: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

// Auto-increment ID before saving
UserAccessModuleSchema.pre("save", async function (next) {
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
  "userAccessSchema",
  UserAccessModuleSchema,
  "userAccessSchema",
);

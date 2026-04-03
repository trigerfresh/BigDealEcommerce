import mongoose from "mongoose";
import Counter from "./counter.js";
import { Schema } from "mongoose";

const AdminSchema = new Schema(
  {
    id: { type: Number, required: true, unique: true },

    fullname: { type: String, default: "Admin" },

    password: { type: String, required: true },

    email: { type: String, required: true, unique: true },

    phone: { type: String, default: "" },

    address: { type: String, default: "" },

    city: { type: String, default: "" },

    pincode: { type: String, default: "" },

    role: { type: String, default: "admin" },

    modules: { type: String, default: "" },

    reportinguser: { type: String, default: "" },

    profileImage: { type: String, default: "" },

    companyId: { type: Number, required: true },

    lastLoginIp: { type: String, default: "" },

    lastLogin: { type: Date, default: null },

    lastLogout: { type: Date, default: null },

    lockScreen: { type: String, default: "N" },

    lockUrl: { type: String, default: "" },

    createdBy: { type: Number, default: null },

    createdOn: { type: Date, default: Date.now },

    modifiedBy: { type: Number, default: null },

    modifiedOn: { type: Date, default: null },

    disabledBy: { type: Number, default: 0 },

    disabledOn: { type: Date, default: null },
  },
  { timestamps: false }
);

// Auto-increment ID before saving
AdminSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "admin_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("users", AdminSchema);

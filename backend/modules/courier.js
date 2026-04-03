import mongoose from "mongoose";
import Counter from "./counter.js";

/* ---------------- CONTACT DETAILS ---------------- */
const ContactSchema = new mongoose.Schema(
  {
    contprname: { type: String, default: "" },
    contprno1: { type: String, default: "" },
    contprno2: { type: String, default: "" },
    offadd: { type: String, default: "" },
    email: { type: String, default: "" },
  },
  { _id: false }
);

/* ---------------- PREPAID ZONES ---------------- */
const PrepaidZoneSchema = new mongoose.Schema(
  {
    names: {
      zone1: { type: String, default: "" },
      zone2: { type: String, default: "" },
      zone3: { type: String, default: "" },
      zone4: { type: String, default: "" },
      zone5: { type: String, default: "" },
      zone6: { type: String, default: "" },
    },
    tat: {
      zone1: { type: String, default: "" },
      zone2: { type: String, default: "" },
      zone3: { type: String, default: "" },
      zone4: { type: String, default: "" },
      zone5: { type: String, default: "" },
      zone6: { type: String, default: "" },
    },
    weight: {
      zone1: { type: String, default: "" },
      zone2: { type: String, default: "" },
      zone3: { type: String, default: "" },
      zone4: { type: String, default: "" },
      zone5: { type: String, default: "" },
      zone6: { type: String, default: "" },
    },
    charges: {
      zone1: { type: String, default: "" },
      zone2: { type: String, default: "" },
      zone3: { type: String, default: "" },
      zone4: { type: String, default: "" },
      zone5: { type: String, default: "" },
      zone6: { type: String, default: "" },
    },
  },
  { _id: false }
);

/* ---------------- COD ZONES ---------------- */
const CodZoneSchema = new mongoose.Schema(
  {
    names: {
      zone1: { type: String, default: "" },
      zone2: { type: String, default: "" },
      zone3: { type: String, default: "" },
      zone4: { type: String, default: "" },
      zone5: { type: String, default: "" },
      zone6: { type: String, default: "" },
    },
    tat: {
      zone1: { type: String, default: "" },
      zone2: { type: String, default: "" },
      zone3: { type: String, default: "" },
      zone4: { type: String, default: "" },
      zone5: { type: String, default: "" },
      zone6: { type: String, default: "" },
    },
    weight: {
      zone1: { type: String, default: "" },
      zone2: { type: String, default: "" },
      zone3: { type: String, default: "" },
      zone4: { type: String, default: "" },
      zone5: { type: String, default: "" },
      zone6: { type: String, default: "" },
    },
    charges: {
      zone1: { type: String, default: "" },
      zone2: { type: String, default: "" },
      zone3: { type: String, default: "" },
      zone4: { type: String, default: "" },
      zone5: { type: String, default: "" },
      zone6: { type: String, default: "" },
    },
  },
  { _id: false }
);

/* ---------------- MAIN SCHEMA ---------------- */
const CourierSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true },
    active: { type: String, default: "1" },
    courierName: { type: String, required: true },
    userfile: { type: String, default: "" },

    contact: ContactSchema,
    prepaid: PrepaidZoneSchema,
    cod: CodZoneSchema,

    sortOrder: { type: Number, default: null },

    createdOn: { type: Date, default: Date.now },
    createdBy: { type: Number, default: null },

    modifiedOn: { type: Date, default: null },
    modifiedBy: { type: Number, default: null },

    disabledOn: { type: Date, default: null },
    disabledBy: { type: Number, default: null },

    branchId: { type: Number, required: true },
    companyId: { type: Number, required: true },
  },
  { timestamps: false }
);

/* ---------------- AUTO INCREMENT ---------------- */
CourierSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "courier_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("Courier", CourierSchema, "courier");

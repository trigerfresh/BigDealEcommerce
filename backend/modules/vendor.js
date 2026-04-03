import mongoose from "mongoose";
import Counter from "./counter.js";

const PickupAddressSchema = new mongoose.Schema(
  {
    roomno: { type: String, required: true },
    street: { type: String, required: true },
    landmark: { type: String, required: true },
    pincode: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
  },
  { _id: false }
);

const BankDetailsSchema = new mongoose.Schema(
  {
    ac_no: { type: String, required: true },
    ifsc_code: { type: String, required: true },
    bank_name: { type: String, required: true },
    branch_name: { type: String, required: true },
  },
  { _id: false }
);

const VendorSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    active: { type: String, default: "1" },
    vendor_name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    company_name: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    gst_no: { type: String, required: true },
    brand_names: [{ type: String }],
    verified: { type: Number, default: 0 },
    rejected: { type: Number, default: 0 },
    createdOn: {
      type: Date,
      default: Date.now,
    },
    pickup_address: PickupAddressSchema,
    bank_details: BankDetailsSchema,
  },
  { timestamps: true }
);

// Auto-increment ID before saving
VendorSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "vendor_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("VendorSchema", VendorSchema, "vendors");

import mongoose from "mongoose";
import Counter from "./counter.js";
const { Schema } = mongoose;

const RegistrationSchema = new Schema(
  {
    id: { type: Number, required: true, unique: true },

    school: { type: String, default: null, trim: true },

    fullname: { type: String, required: true, trim: true },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },

    password: { type: String, required: true, trim: true },

    address: { type: String, default: null, trim: true },

    city: { type: String, default: null, trim: true },

    state: { type: String, default: null, trim: true },

    country: { type: String, default: null, trim: true },

    zipcode: { type: Number, default: null },

    phone: { type: String, default: null, trim: true },

    active: { type: String, default: "0" },

    username: { type: String, default: null, trim: true },

    schoolCode: { type: String, default: null, trim: true },

    uniqueCode: { type: String, default: null, trim: true },

    lastLoginIp: { type: String, default: null, trim: true },

    lastLogin: { type: Date, default: null },

    lastLogout: { type: Date, default: null },

    lockUrl: { type: String, default: null, trim: true },

    registrationDate: { type: Date, default: Date.now },

    authenticationCode: { type: String, default: null, trim: true },

    computerName: { type: String, default: null, trim: true },

    shippingAddress: { type: String, default: null, trim: true },
  },
  { timestamps: true } // adds createdAt, updatedAt
);

// Auto-increment ID before saving
RegistrationSchema.pre("save", async function (next) {
  if (this.id) return next(); // if id already set

  const counter = await Counter.findOneAndUpdate(
    { name: "register_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("Register", RegistrationSchema, "register");

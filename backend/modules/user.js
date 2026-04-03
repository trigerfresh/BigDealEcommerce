import mongoose from "mongoose";
import Counter from "./counter.js";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },

    active: { type: String, default: "1" },

    fullname: {
      type: String,
      required: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
    },

    phone: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    city: {
      type: String,
      default: "",
    },

    pincode: {
      type: String,
      default: "",
    },

    img: { type: String, default: "" },

    specialRights: { type: String, default: "1" },

    role: {
      type: String,
      default: "user",
    },

    // "1,7,11" -> store as [1,7,11]
    modules: {
      type: [Number],
      default: [],
    },

    subModules: {
      type: [Number],
      default: [],
    },

    ref_by_name: { type: String, default: "" },
    ref_by_phone: { type: String, default: "" },
    monthly_ctc: { type: String, default: "" },

    reportinguser: {
      type: String,
      default: "",
    },

    profileImage: {
      type: String,
      default: "",
    },

    companyId: {
      type: Number,
      required: true,
      index: true,
    },

    lastLoginIp: {
      type: String,
      default: "",
    },

    lastLogin: {
      type: Date,
      default: null,
    },

    lastLogout: {
      type: Date,
      default: null,
    },

    lockScreen: {
      type: String,
      enum: ["Y", "N"],
      default: "N",
    },

    lockUrl: {
      type: String,
      default: "",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId, // match with SubCategory _id type
      required: false,
      ref: "users",
    },

    createdOn: {
      type: Date,
      default: Date.now,
    },

    modifiedBy: {
      type: Number,
      default: null,
    },

    modifiedOn: {
      type: Date,
      default: null,
    },

    disabledBy: {
      type: Number,
      default: 0,
    },

    disabledOn: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: false,
  },
);

// Auto-increment ID before saving
userSchema.pre("validate", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "user_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  this.id = counter.seq;
  next();
});
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);

  next();
});

// PASSWORD COMPARE METHOD
userSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model("User", userSchema, "users");

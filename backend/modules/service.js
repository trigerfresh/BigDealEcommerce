import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },

    active: {
      type: String, // keeping string because DB has "1" / "0"
      enum: ["0", "1"],
      default: "1",
    },

    serviceName: {
      type: String,
      required: true,
      trim: true,
    },

    imageLink: {
      type: String,
      default: "",
    },

    sortOrder: {
      type: Number,
      default: 0,
    },

    prDisc: {
      type: String,
      default: "",
    },

    createdOn: {
      type: Date,
      default: Date.now,
    },

    branchId: {
      type: Number,
      required: true,
    },

    companyId: {
      type: Number,
      required: true,
    },

    createdBy: {
      type: Number,
      required: true,
    },

    isAvailable: {
      type: String, // "0" / "1"
      enum: ["0", "1"],
      default: "1",
    },
  },
  {
    collection: "services", // 👈 collection name
    versionKey: false,
  }
);

const Service = mongoose.model("Service", serviceSchema);
export default Service;

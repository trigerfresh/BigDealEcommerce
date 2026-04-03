import mongoose from "mongoose";

const HSNSchema = new mongoose.Schema(
  {
    hsnNumber: {
      type: Number,
      required: true,
    },

    minRange: {
      type: Number,
      default: null,
    },

    minGSTPerc: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    maxGstPerc: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    hide: {
      type: Boolean,
      default: false, // N = false, Y = true
    },

    createdOn: {
      type: Date,
      default: Date.now,
    },

    modifiedOn: {
      type: Date,
      default: null,
    },

    disabledOn: {
      type: Date,
      default: null,
    },

    createdBy: { type: Number, required: true },
    modifiedBy: { type: Number, default: null },
    disabledBy: { type: Number, default: null },
    branchId: { type: Number, required: true },
    companyId: { type: Number, required: true },
  },
  { timestamps: false },
);

export default mongoose.model("hsnRules", HSNSchema, "hsnRules");

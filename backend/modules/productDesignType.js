import mongoose from "mongoose";

const DesignTypeSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },

    design_type: {
      type: String,
      required: true,
      trim: true,
    },

    active: {
      type: Boolean,
      default: true,
    },

    specific_gravity: {
      type: Number,
      default: null,
    },

    labour_rate_per_grams: {
      type: Number,
      default: 0,
    },

    material_weight: {
      type: Number,
      default: null,
    },

    min_charges: {
      type: String,
      default: "",
      trim: true,
    },

    sort_order: {
      type: Number,
      default: 0,
    },

    hsn_code: {
      type: Number,
      default: null,
    },

    group_name: {
      type: String,
      default: "",
      trim: true,
    },

    gst_perc: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "productDesignDescription",
  DesignTypeSchema,
  "productDesignDescription"
);

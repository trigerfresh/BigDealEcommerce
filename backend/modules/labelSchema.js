import mongoose from "mongoose";

const labelSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
    },
    label: {
      type: String,
      require: true,
    },
    displayText: {
      type: String,
      require: true,
    },
    active: { type: String, default: "1" },
  },
  { timestamps: false }
);

export default mongoose.model("labelSetting", labelSchema, "labelSetting");

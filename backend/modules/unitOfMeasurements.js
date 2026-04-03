import mongoose from "mongoose";
import Counter from "./counter.js";

const unitMeasurementSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    symbol: {
      type: String,
      required: true,
      trim: true,
    },

    sortOrder: {
      type: Number,
      required: true,
    },

    active: {
      type: String,
      enum: ["0", "1"],
      default: "1",
    },
  },
  { timestamps: true },
  { collection: "UnitMeasurement" }
);

// Auto-increment ID before saving
unitMeasurementSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "unit-of-measurements_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model(
  "UnitMeasurement",
  unitMeasurementSchema,
  "UnitMeasurement"
);

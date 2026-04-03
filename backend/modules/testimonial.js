import mongoose from "mongoose";
import Counter from "./counter.js";

const TestimonialSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },

    active: {
      type: String,
      default: "1",
    },

    clientName: {
      type: String,
      required: true,
      trim: true,
    },

    image: { type: String, default: null },

    designation: {
      type: String,
      required: true,
      trim: true,
    },

    comments: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    createdOn: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Auto-increment ID before saving
TestimonialSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "testimonial_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("Testimonial", TestimonialSchema, "testimonial");

import mongoose from "mongoose";
import Counter from "./counter.js";

const GstRuleSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },

    category: { type: String, required: true },
    hide: { type: String, enum: ["Y", "N"], default: "N" },

    minRange: { type: Number, required: true },
    mingstPerc: { type: Number, required: true },
    maxgstPerc: { type: Number, required: true },

    createdBy: { type: Number, required: true },
    createdOn: { type: Date, default: Date.now },

    modifiedBy: { type: Number, default: null },
    modifiedOn: { type: Date, default: null },

    disabledBy: { type: Number, default: 0 },
    disabledOn: { type: Date, default: null },

    branchId: { type: Number, required: true },
    companyId: { type: Number, required: true },

    categoryId: { type: Number, default: null },
    subcategoryId: { type: Number, default: null },
  },
  { timestamps: false }
);

// Auto-increment ID before saving
GstRuleSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "gst_rules_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("GstRule", GstRuleSchema, "gstRules");

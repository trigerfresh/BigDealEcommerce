import mongoose from "mongoose";
import Counter from "./counter.js";

const inventorySchema = new mongoose.Schema(
  {
    id: { type: Number, require: true, unique: true },
    skucode: { type: String, required: true, index: true },
    itemName: { type: String, required: true },
    size: { type: String, default: "" }, // Note: Stores "Tools And Machinery"
    active: { type: String, default: "1" },
    warehousecode: { type: String, default: null },
    productId: { type: String, required: true },
    prodDescId: { type: String, default: null },
    stockCount: { type: String }, // Note: Stores "Consumable"
    audit: {
      createdBy: { type: String },
      createdOn: { type: Date, default: Date.now },
      modifiedBy: { type: String, default: null },
      modifiedOn: { type: Date, default: null },
      disabledBy: { type: String, default: null },
      disabledOn: { type: Date, default: null },
    },
  },
  { timestamps: false },
); // We are handling timestamps manually via your audit fields

// Auto-increment ID before saving
inventorySchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "inventory_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("productStock", inventorySchema, "productStock");

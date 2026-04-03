import mongoose from "mongoose";
const { Schema, model } = mongoose;
import Counter from "./counter.js";

const ProductsDetailSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  size: { type: String, default: "" },
  colour: { type: String, default: "" },
  hsn: { type: String, default: "" },
  weight: { type: String, default: "" },
  publisher: { type: String, default: "" },
  barcode: { type: String, default: "" },
  series: { type: String, default: "" },

  productId: {
    type: mongoose.Schema.Types.ObjectId, // match with SubCategory _id type
    required: true,
    ref: "Products",
  },

  salePrice: { type: Number, default: 0 },
  skuCode: { type: String, required: true, unique: true },
  mrpPrice: { type: Number, default: 0 },
  shippingPrice: { type: Number, default: null },

  gstType: { type: String, default: "n/a" },

  startDate: { type: Date, default: null },
  endDate: { type: Date, default: null },
  paymentMethod: { type: String, default: null },

  createdBy: { type: Number, default: null },
  createdOn: { type: Date, default: null },
  modifiedOn: { type: Date, default: null },
  modifiedBy: { type: Number, default: null },

  itemDesc: { type: String, default: "" },
  disabledBy: { type: Number, default: null },
  disabledOn: { type: Date, default: null },

  branchId: { type: Number, default: null },
  companyId: { type: Number, default: null },

  kitLabel: { type: String, default: "" },
  itemType: { type: String, default: "Loose Allowed" },
  proImage: { type: String, default: "" },
  avlQty: { type: Number, default: 0 },

  allowedBasedOn: { type: String, default: "" },
  cadPrice: { type: Number, default: 0 },
});

// Auto-increment ID before saving
ProductsDetailSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "product_details_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model(
  "productDetailDescription",
  ProductsDetailSchema,
  "productDetailDescription"
);

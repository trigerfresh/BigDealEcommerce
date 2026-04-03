const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const ProductsDetailSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  size: { type: String, default: "" },
  colour: { type: String, default: "" },
  hsn: { type: String, default: "" },
  weight: { type: String, default: "" },
  qty: { type: String, default: "0" },
  publisher: { type: String, default: "" },
  barcode: { type: String, default: "" },
  series: { type: String, default: "" },

  productId: { type: Number, required: true },

  salePrice: { type: Number, default: 0 },
  skuCode: { type: String, default: "" },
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
  avlQty: { type: String, default: "" },

  allowedBasedOn: { type: String, default: "" },
  cadPrice: { type: Number, default: 0 },
});

module.exports =
  mongoose.models.ProductsDetails ||
  mongoose.model(
    "productDetailDescription",
    ProductsDetailSchema,
    "productDetailDescription"
  );

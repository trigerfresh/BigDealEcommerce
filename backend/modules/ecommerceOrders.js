import mongoose from "mongoose";
import Counter from "./counter.js";
const { Schema } = mongoose;

const OrderSchema = new Schema(
  {
    id: { type: Number, required: true },

    city: { type: String },
    country: { type: String },
    state: { type: String },
    pincode: { type: Number },

    remark: { type: String, default: null },
    hide: { type: String }, // "N"
    fulfiled: { type: String }, // "0"

    cgst: { type: Number, default: 0.0 },
    sgst: { type: Number, default: 0.0 },
    dispatched: { type: String }, // "0"

    qty: { type: Number },

    prunitwithoutgst: { type: Number },
    cartid: { type: String },

    status: { type: String, default: null },

    orderId: { type: String },
    suborderId: { type: String },

    orderDate: { type: Date },

    companyName: { type: String },
    skuCode: { type: String },

    productName: { type: String },
    salePrice: { type: Number },

    customerName: { type: String },
    customerAddress: { type: String },
    contactNo: { type: String },
    emailId: { type: String },

    createdBy: { type: Number, default: null },
    createdOn: { type: Date, default: Date.now },

    branchId: { type: Number, default: null },
    companyId: { type: Number, default: null },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Register", // <-- Your collection/model name
      required: true,
    },

    shippingPrice: { type: Number },

    productDescription: { type: String },

    productId: { type: Number },
    productDescId: { type: Number },

    gstPercentage: { type: Number, default: null },
    gstType: { type: String },

    userIp: { type: String },

    modifiedBy: { type: Number, default: null },
    modifiedOn: { type: Date, default: null },

    disabledBy: { type: Number, default: null },
    disabledOn: { type: Date, default: null },

    dispatchedOn: { type: Date, default: null },
    dispatchedBy: { type: Number, default: null },

    paymentMode: { type: String },

    totalPrice: { type: Number },
    transactionId: { type: String },

    finalAmount: { type: Number },
    discType: { type: String },
    discAmt: { type: Number },
    totalDiscount: { type: Number },
  },
  { timestamps: false } // already has createdOn, modifiedOn
);
OrderSchema.pre("save", async function (next) {
  if (this.id) return next(); // if id already set

  const counter = await Counter.findOneAndUpdate(
    { name: "order_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model(
  "ecommerceOrders",
  OrderSchema,
  "ecommerceOrders"
);

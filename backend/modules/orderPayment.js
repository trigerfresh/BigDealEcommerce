import mongoose from "mongoose";
import Counter from "./counter.js";

const OrderPaymentSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },

    orderDate: { type: Date, required: true },
    orderId: { type: String, required: true },
    suborderId: { type: String, required: true },

    skuCode: { type: String, required: true },
    productName: { type: String, required: true },
    customerName: { type: String, required: true },

    paymentMode: { type: String, required: true },
    bankName: { type: String, required: true },
    bankAc: { type: String, required: true },

    transactionId: { type: String, required: true },
    transactionType: { type: String, required: true },
    transactionSummary: { type: String, required: true },
    transactionDate: { type: Date, required: true },

    receivedAmt: { type: Number, required: true },

    branchId: { type: Number, required: true },
    companyId: { type: Number, required: true },

    hide: { type: String, enum: ["N", "Y"], default: "N" },

    createdBy: { type: Number, required: true },
    createdOn: { type: Date, default: Date.now },

    disabledBy: { type: Number, default: null },
    disabledOn: { type: Date, default: null },
  },
  { timestamps: false }
);

OrderPaymentSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "order_transaction_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model(
  "orderPayment",
  OrderPaymentSchema,
  "orderPayment"
);

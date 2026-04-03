import mongoose from "mongoose";
import Counter from "./counter.js";

const { Schema } = mongoose;

const BillDetails = new Schema(
  {
    id: { type: Number, required: true }, // Int32
    totalgst: { type: Number, default: 0 }, // Decimal
    remark: { type: String, default: null }, // String / null

    city: { type: String },
    country: { type: String },
    state: { type: String },
    pincode: { type: String }, // sometimes number/string

    mode: { type: String, default: null }, // null / string

    status: { type: String },
    invoiceNo: { type: String },

    totalAmount: { type: Number }, // Decimal
    customerName: { type: String },
    cashDiscount: { type: Number, default: null }, // Decimal / null
    receivedAmount: { type: Number, default: null },
    balanceAmount: { type: Number, default: null },

    percDiscount: { type: Number, default: null },
    totalDiscount: { type: Number, default: null },

    shippingCharges: { type: Number, default: 0 },

    customerAddress: { type: String },
    contactNo: { type: String },
    emailId: { type: String },

    customerId: { type: Number }, // Int32

    transactionId: { type: String, default: null }, // String / null
    discountCode: { type: String, default: null },
    cardName: { type: String, default: null },

    orderStatus: { type: String, default: null },
    responseAmount: { type: Number, default: null },
    paymentId: { type: String, default: null },

    createdOn: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: false }
);
BillDetails.pre("save", async function (next) {
  if (this.id) return next(); // if id already set

  const counter = await Counter.findOneAndUpdate(
    { name: "invoice_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("billDetails", BillDetails, "billDetails");

import mongoose from "mongoose";
import Counter from "./counter.js";

const ProductSchema = new mongoose.Schema(
  {
    productid: { type: Number, required: true, unique: true },
    productDetailsObjId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "productDetailDescription",
    },

    dressmadefor: { type: String, default: null },
    standard: { type: String, default: "" },
    gender: { type: String, default: "" },

    image1: { type: String, default: "" },
    image2: { type: String, default: "" },
    image3: { type: String, default: "" },
    image4: { type: String, default: "" },
    image5: { type: String, default: "" },
    image6: { type: String, default: "" },
    image7: { type: String, default: "" },

    hide: { type: String, enum: ["Y", "N"], default: "N" },

    weight: { type: String, default: "0" },

    length: { type: String, default: "" },
    width: { type: String, default: "" },
    height: { type: String, default: "" },
    color: { type: String, default: "" },
    taste: { type: String, default: "" },
    brand: { type: String, default: "" },

    featured: { type: String, default: "1" },
    special: { type: String, default: "0" },
    deals: { type: String, default: "0" },
    popular: { type: String, default: "0" },

    preorder: { type: String, default: "0" },
    verified: { type: Number, default: 0 },
    rejected: { type: Number, default: 0 },

    hsn: { type: String, default: null },
    itemName: { type: String, required: true },

    sizeChart: { type: String, default: "" },

    serviceId: { type: Number },
    branchId: { type: Number, required: true },
    companyId: { type: Number, required: true },
    vendorId: { type: Number, default: 0 },

    productDescription: { type: String, default: "" },

    createdBy: { type: Number, default: null },
    createdOn: { type: Date, default: null },

    modifiedBy: { type: Number, default: null },
    modifiedOn: { type: Date, default: null },

    disabledBy: { type: Number, default: null },
    disabledOn: { type: Date, default: null },

    schoolId: { type: String, default: "" },
    sortOrder: { type: Number, default: null },
    active: { type: String, default: "1" },
    discStartDate: { type: String, default: "" },
    discEndDate: { type: String, default: "" },
    discType: { type: String, default: "" },
    discAmt: { type: String, default: "" },

    weightAfterPackaging: { type: String, default: "0" },
    divideBy: { type: String, default: "0" },
    volWeight: { type: String, default: "0" },

    specialNote: { type: String, default: "0" },

    newArrival: { type: String, default: "1" },

    paymentMethod: { type: String, default: null },

    fromDate: { type: Date },
    toDate: { type: Date },

    productType: { type: String, default: "Single" },
    singleProduct: { type: String, default: "0" },

    metaTitle: { type: [String], default: "" },
    metaKeywords: { type: [String], default: "" },
    metaDescription: { type: [String], default: "" },

    videoPath: { type: String, default: "0" },

    kitQty: { type: String, default: "" },
    kitDisplayType: { type: String, default: "" },

    shippingCharges: { type: String, default: "" },
    shippingMethod: { type: String, default: "" },

    userManual: { type: String, default: "" },

    countryOfOrigin: { type: String, default: null },
    certificatePath: { type: String, default: "" },

    bulletPt1: { type: String, default: "" },
    bulletPt2: { type: String, default: "" },
    bulletPt3: { type: String, default: "" },
    bulletPt4: { type: String, default: "" },
    bulletPt5: { type: String, default: "" },
    bulletPt6: { type: String, default: "" },

    displayType: { type: String, default: "0" },

    // category: { type: String, default: "" },
    // subcategory: { type: String, default: "" },
    // childCategory: { type: String, default: "" },
    childCategoryName: { type: String, default: null },
    childCategoryId: {
      type: mongoose.Schema.Types.ObjectId, // match with SubCategory _id type
      required: true,
      ref: "subcategories",
    },
    subCategoryName: { type: String, default: null },
    subCategoryId: {
      type: mongoose.Schema.Types.ObjectId, // match with SubCategory _id type
      required: true,
      ref: "subcategories",
    },
    categoryName: { type: String, default: null },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId, // or mongoose.Schema.Types.ObjectId if your _id is ObjectId
      required: true,
      ref: "categories", // adjust to your primary model name
    },
    primaryCategoryName: { type: String, default: null },
    primaryCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "primaryCategories",
    },
  },
  { collection: "products" }
);

// Auto-increment ID before saving
ProductSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "product_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("Products", ProductSchema, "products");

// {
//   title: "Python Programming",
//   primaryCategory: "Higher Education",
//   subCategory: "BSC",
//   childCategory: "IT",

//   // Extra flexibility
//   tags: ["python", "programming", "bsc", "bca"],
//   subjects: ["Computer Science"],
//   author: "John Doe",
//   language: "English",
//   semester: 3
// }

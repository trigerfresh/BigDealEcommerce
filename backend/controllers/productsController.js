import Products from "../modules/products.js";
import ProductsDetails from "../modules/productsDetails.js";
import childCategorySchema from "../modules/childCategories.js";
import subCategorySchema from "../modules/subCategories.js";
import PrimaryCategorySchema from "../modules/primaryCategories.js";
import Service from "../modules/service.js";
import CategoriesSchema from "../modules/categories.js";
import ExcelJS from "exceljs";
import Discount from "../modules/discount.js";
import { basePath } from "../utils/basePath.js";
import Counter from "../modules/counter.js";

const getAllProductsWithDetails = async (req, res) => {
  try {
    console.log("getAllProductsWithDetails");
    const {
      primary = "",
      category = "",
      subCategory = "",
      childCategory = "",
      page = 1,
      limit = 20,
    } = req.query;

    const skip = (page - 1) * limit;
    let matchFilter = {};

    /* ----------------------------------
       1️⃣ Resolve category hierarchy smartly
    ---------------------------------- */

    if (childCategory != "") {
      const child = await childCategorySchema
        .findOne({
          childCategoryName: childCategory,
        })
        .select("childCategoryId subCategoryId categoryId primaryCategoryId");

      if (!child) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        childCategoryId: child._id,
        subCategoryId: child.subCategoryId,
        categoryId: child.categoryId,
        primaryCategoryId: child.primaryCategoryId,
        verified: 1,
        active: "1",
      };
    } else if (subCategory != "") {
      const sub = await subCategorySchema
        .findOne({
          subCategoryName: subCategory,
        })
        .select("_id categoryId primaryCategoryId");

      if (!sub) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        subCategoryId: sub._id,
        categoryId: sub.categoryId,
        primaryCategoryId: sub.primaryCategoryId,
        verified: 1,
        active: "1",
      };
    } else if (category != "") {
      const cat = await CategoriesSchema.findOne({
        categoryName: category,
      }).select("_id primaryCategoryId");

      if (!cat) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        categoryId: cat._id,
        primaryCategoryId: cat.primaryCategoryId,
        verified: 1,
        active: "1",
      };
    } else if (primary != "") {
      const prim = await PrimaryCategorySchema.findOne({
        primaryCategoriesName: primary,
      }).select("_id");

      if (!prim) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        primaryCategoryId: prim._id,
        verified: 1,
      };
    } else {
      matchFilter = { verified: 1, active: "1" };
    }

    /* ----------------------------------
       2️⃣ Count & paginate
    ---------------------------------- */

    const total = await Products.countDocuments(matchFilter);
    const totalPages = Math.ceil(total / limit);

    /* ----------------------------------
       3️⃣ Aggregation
    ---------------------------------- */

    const products = await Products.aggregate([
      { $match: matchFilter },
      // 1️⃣ PRODUCT DETAILS DESCRIPTION
      {
        $lookup: {
          from: "productDetailDescription",
          let: { pid: "$productid" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $or: [
                    { $eq: ["$product_id", "$$pid"] },
                    { $eq: ["$productId", "$$pid"] },
                    { $eq: ["$productid", "$$pid"] },
                  ],
                },
              },
            },
          ],
          as: "details",
        },
      },

      {
        $unwind: {
          path: "$details",
          preserveNullAndEmptyArrays: true,
        },
      },

      // 2️⃣ PRO SPECIFICATION LOOKUP (NEW)
      {
        $lookup: {
          from: "proSpecification",
          let: { pid: "$productid" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $or: [
                    { $eq: ["$product_id", "$$pid"] },
                    { $eq: ["$productId", "$$pid"] },
                    { $eq: ["$productid", "$$pid"] },
                  ],
                },
              },
            },
          ],
          as: "specification",
        },
      },

      {
        $unwind: {
          path: "$specification",
          preserveNullAndEmptyArrays: true,
        },
      },
    ])
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 });

    res.json({
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages,
      data: products,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

const getAllRejectProductsWithDetails = async (req, res) => {
  try {
    console.log("getAllRejectProductsWithDetails");
    const {
      primary = "",
      category = "",
      subCategory = "",
      childCategory = "",
      page = 1,
      limit = 20,
    } = req.query;

    const skip = (page - 1) * limit;
    let matchFilter = {};

    /* ----------------------------------
       1️⃣ Resolve category hierarchy smartly
    ---------------------------------- */

    if (childCategory != "") {
      const child = await childCategorySchema
        .findOne({
          childCategoryName: childCategory,
        })
        .select("childCategoryId subCategoryId categoryId primaryCategoryId");

      if (!child) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        childCategoryId: child._id,
        subCategoryId: child.subCategoryId,
        categoryId: child.categoryId,
        primaryCategoryId: child.primaryCategoryId,
        active: "0",
      };
    } else if (subCategory != "") {
      const sub = await subCategorySchema
        .findOne({
          subCategoryName: subCategory,
        })
        .select("_id categoryId primaryCategoryId");

      if (!sub) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        subCategoryId: sub._id,
        categoryId: sub.categoryId,
        primaryCategoryId: sub.primaryCategoryId,
        active: "0",
      };
    } else if (category != "") {
      const cat = await CategoriesSchema.findOne({
        categoryName: category,
      }).select("_id primaryCategoryId");

      if (!cat) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        categoryId: cat._id,
        primaryCategoryId: cat.primaryCategoryId,
        active: "0",
      };
    } else if (primary != "") {
      const prim = await PrimaryCategorySchema.findOne({
        primaryCategoriesName: primary,
      }).select("_id");

      if (!prim) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        primaryCategoryId: prim._id,
        active: "0",
      };
    } else {
      matchFilter = { verified: 0, rejected: 1 };
    }

    /* ----------------------------------
       2️⃣ Count & paginate
    ---------------------------------- */

    const total = await Products.countDocuments(matchFilter);
    const totalPages = Math.ceil(total / limit);

    /* ----------------------------------
       3️⃣ Aggregation
    ---------------------------------- */

    const products = await Products.aggregate([
      { $match: matchFilter },
      // 1️⃣ PRODUCT DETAILS DESCRIPTION
      {
        $lookup: {
          from: "productDetailDescription",
          let: { pid: "$productid" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $or: [
                    { $eq: ["$product_id", "$$pid"] },
                    { $eq: ["$productId", "$$pid"] },
                    { $eq: ["$productid", "$$pid"] },
                  ],
                },
              },
            },
          ],
          as: "details",
        },
      },

      {
        $unwind: {
          path: "$details",
          preserveNullAndEmptyArrays: true,
        },
      },

      // 2️⃣ PRO SPECIFICATION LOOKUP (NEW)
      {
        $lookup: {
          from: "proSpecification",
          let: { pid: "$productid" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $or: [
                    { $eq: ["$product_id", "$$pid"] },
                    { $eq: ["$productId", "$$pid"] },
                    { $eq: ["$productid", "$$pid"] },
                  ],
                },
              },
            },
          ],
          as: "specification",
        },
      },

      {
        $unwind: {
          path: "$specification",
          preserveNullAndEmptyArrays: true,
        },
      },
    ])
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 });

    res.json({
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages,
      data: products,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

const getAllRestoreProductsWithDetails = async (req, res) => {
  try {
    console.log("getAllRestoreProductsWithDetails");
    const {
      primary = "",
      category = "",
      subCategory = "",
      childCategory = "",
      page = 1,
      limit = 20,
    } = req.query;

    const skip = (page - 1) * limit;
    let matchFilter = {};

    /* ----------------------------------
       1️⃣ Resolve category hierarchy smartly
    ---------------------------------- */

    if (childCategory != "") {
      const child = await childCategorySchema
        .findOne({
          childCategoryName: childCategory,
        })
        .select("childCategoryId subCategoryId categoryId primaryCategoryId");

      if (!child) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        childCategoryId: child._id,
        subCategoryId: child.subCategoryId,
        categoryId: child.categoryId,
        primaryCategoryId: child.primaryCategoryId,
        active: "0",
      };
    } else if (subCategory != "") {
      const sub = await subCategorySchema
        .findOne({
          subCategoryName: subCategory,
        })
        .select("_id categoryId primaryCategoryId");

      if (!sub) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        subCategoryId: sub._id,
        categoryId: sub.categoryId,
        primaryCategoryId: sub.primaryCategoryId,
        active: "0",
      };
    } else if (category != "") {
      const cat = await CategoriesSchema.findOne({
        categoryName: category,
      }).select("_id primaryCategoryId");

      if (!cat) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        categoryId: cat._id,
        primaryCategoryId: cat.primaryCategoryId,
        active: "0",
      };
    } else if (primary != "") {
      const prim = await PrimaryCategorySchema.findOne({
        primaryCategoriesName: primary,
      }).select("_id");

      if (!prim) return res.json({ page, limit, total: 0, data: [] });

      matchFilter = {
        primaryCategoryId: prim._id,
        active: "0",
      };
    } else {
      matchFilter = { active: "0" };
    }

    /* ----------------------------------
       2️⃣ Count & paginate
    ---------------------------------- */

    const total = await Products.countDocuments(matchFilter);
    const totalPages = Math.ceil(total / limit);

    /* ----------------------------------
       3️⃣ Aggregation
    ---------------------------------- */

    const products = await Products.aggregate([
      { $match: matchFilter },
      // 1️⃣ PRODUCT DETAILS DESCRIPTION
      {
        $lookup: {
          from: "productDetailDescription",
          let: { pid: "$productid" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $or: [
                    { $eq: ["$product_id", "$$pid"] },
                    { $eq: ["$productId", "$$pid"] },
                    { $eq: ["$productid", "$$pid"] },
                  ],
                },
              },
            },
          ],
          as: "details",
        },
      },

      {
        $unwind: {
          path: "$details",
          preserveNullAndEmptyArrays: true,
        },
      },

      // 2️⃣ PRO SPECIFICATION LOOKUP (NEW)
      {
        $lookup: {
          from: "proSpecification",
          let: { pid: "$productid" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $or: [
                    { $eq: ["$product_id", "$$pid"] },
                    { $eq: ["$productId", "$$pid"] },
                    { $eq: ["$productid", "$$pid"] },
                  ],
                },
              },
            },
          ],
          as: "specification",
        },
      },

      {
        $unwind: {
          path: "$specification",
          preserveNullAndEmptyArrays: true,
        },
      },
    ])
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 });

    res.json({
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages,
      data: products,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

const addNewProductDetails = async (req, res) => {
  try {
    const {
      productName,
      primaryCategory,
      category,
      subCategory,
      childCategory,
      paymentMethod,
      country,
      productWeight,
      hsnCode,
      gender,
      gstType,
      unitMeasurement,
      services,
      sortOrder,
    } = req.body;

    if (
      !productName ||
      !primaryCategory ||
      !category ||
      !subCategory ||
      !childCategory
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Required fields missing" });
    }
    const counter = await Counter.findOneAndUpdate(
      { name: "product_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );
    const productId = counter.seq;
    const findCategory = await CategoriesSchema.findOne({
      categoryName: category,
    });
    // Step 1: Find the Primary Category by name and get its _id
    const findPrimaryCategory = await PrimaryCategorySchema.findOne({
      primaryCategoriesName: primaryCategory,
    });

    const findSubCategory = await subCategorySchema.findOne({
      subCategoryName: subCategory,
    });
    const findChildCategoryId = await childCategorySchema.findOne({
      childCategoryName: childCategory,
    });
    const findServiceId = await Service.findOne({
      serviceName: services,
    });

    const newProduct = new Products(
      {
        productid: productId,
        categoryName: category,
        gender,
        standard: "",
        hsn: hsnCode,
        itemName: productName,
        weight: productWeight,
        primaryCategoryName: primaryCategory,
        primaryCategoryId: findPrimaryCategory._id,
        categoryId: findCategory._id,
        subCategoryName: subCategory,
        subCategoryId: findSubCategory._id,
        childCategoryName: childCategory,
        childCategoryId: findChildCategoryId._id,
        paymentMethod,
        countryOfOrigin: country,
        serviceId: findServiceId.id,
        branchId: 1,
        companyId: 1,
        sortOrder,
        // gstType,
        // unitMeasurement,
        createdOn: new Date(),
      },
      { new: true },
    );
    await newProduct.save();
    res.json({
      success: true,
      message: "Product created successfully",
      newProduct,
    });
  } catch (err) {
    console.log(err);
  }
};

const getPendingProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    // 1️⃣ Build dynamic match filter
    let matchFilter = { verified: 0, rejected: 0, active: "1" };

    // 2️⃣ Count total documents
    const total = await Products.countDocuments(matchFilter);

    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit);

    const products = await Products.aggregate([
      { $match: matchFilter },
      // 1️⃣ PRODUCT DETAILS DESCRIPTION
    ])
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 });

    res.json({
      page,
      limit,
      total,
      totalPages,
      data: products,
    });
  } catch (err) {
    console.log(err);
  }
};

const getProductDataForEdit = async (req, res) => {
  try {
    const { productid } = req.query;

    // 1. Check if it exists OR if it is the string "undefined"
    if (!productid || productid === "undefined") {
      return res.status(400).json({
        success: false,
        message: "A valid numeric Product ID is required.",
      });
    }

    // 2. Convert to number and check if it's actually a number
    const numericId = Number(productid);
    if (isNaN(numericId)) {
      return res.status(400).json({
        success: false,
        message: "Product ID must be a number.",
      });
    }

    // 3. Query using the verified number
    const product = await Products.findOne({ productid: numericId });

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found." });
    }

    return res.status(200).json({ success: true, data: product });
  } catch (err) {
    console.error("Error fetching product data:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
const updateProductDetails = async (req, res) => {
  try {
    const {
      productid,
      productName,
      primaryCategory,
      category,
      subCategory,
      childCategory,
      paymentMethod,
      country,
      productWeight,
      hsnCode,
      gender,
      services,
      sortOrder,
    } = req.body;
    let productId = productid;
    // 1. Validation: Ensure we have an ID
    if (!productId) {
      return res
        .status(400)
        .json({ success: false, message: "Product ID is required" });
    }

    // 2. Find the existing product
    const findProduct = await Products.findOne({ productid: productId });
    if (!findProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    const findServiceId = await Service.findOne({
      serviceName: services,
    });

    // 3. Initialize the update object with standard fields
    let updateFields = {
      itemName: productName,
      paymentMethod: paymentMethod,
      countryOfOrigin: country,
      weight: productWeight,
      hsn: hsnCode,
      gender: gender,
      serviceId: findServiceId.id,
      sortOrder: sortOrder,
    };

    // 4. Conditional Category Logic
    // Only query the DB for a new ID if the category name actually changed
    // PrimaryCategory
    if (
      primaryCategory &&
      primaryCategory !== findProduct.primaryCategoryName
    ) {
      const findPrimaryCategory = await PrimaryCategorySchema.findOne({
        primaryCategoriesName: primaryCategory,
      });

      if (findPrimaryCategory) {
        updateFields.primaryCategoryName = primaryCategory;
        updateFields.primaryCategoryId = findPrimaryCategory._id;
      }
    }
    // Category
    if (category && category !== findProduct.categoryName) {
      const findCategory = await CategoriesSchema.findOne({
        categoryName: category,
      });

      if (findCategory) {
        updateFields.categoryName = findCategory.categoryName;
        updateFields.categoryId = findCategory._id;
      }
    }
    // subcategory
    if (subCategory && subCategory !== findProduct.subCategoryName) {
      const findSubCategory = await subCategorySchema.findOne({
        subCategoryName: subCategory,
      });

      if (findSubCategory) {
        updateFields.subCategoryName = findSubCategory.subCategoryName;
        updateFields.subCategoryId = findSubCategory._id;
      }
    }
    // Child Category
    if (childCategory && childCategory !== findProduct.primaryCategoryName) {
      const findChildCategory = await childCategorySchema.findOne({
        childCategoriesName: childCategory,
      });

      if (findChildCategory) {
        updateFields.childCategoriesName = childCategory;
        updateFields.childCategoryId = findChildCategory._id;
      }
    }
    // You can repeat this logic for 'category', 'subCategory', etc.

    // 5. Perform the actual update in the database
    const updatedProduct = await Products.findOneAndUpdate(
      { productid: productId },
      { $set: updateFields },
      { new: true }, // Returns the updated document
    );

    // 6. Success Response
    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct,
    });
  } catch (err) {
    console.error("Update Error:", err);
    return res.status(500).json({
      success: false,
      message: "An internal server error occurred",
    });
  }
};

const uploadImagesOfProduct = async (req, res) => {
  try {
    const { productid, removedImages } = req.body;

    if (!productid) {
      return res.status(400).json({
        success: false,
        message: "Product ID missing",
      });
    }

    const update = {};

    if (removedImages) {
      const removed = JSON.parse(removedImages);
      removed.forEach((imgKey) => {
        update[imgKey] = "";
      });
    }

    if (req.files) {
      Object.keys(req.files).forEach((key) => {
        console.log(req.files[key][0].filename);
        update[key] = `/assets/img/${req.files[key][0].filename}`;
      });
    }

    console.log("update", update);

    if (Object.keys(update).length === 0) {
      return res.json({
        success: false,
        message: "No changes detected",
      });
    }

    const findProduct = await Products.findOneAndUpdate(
      { productid: Number(productid) },
      { $set: update },
      { new: true },
    );

    res.json({
      success: true,
      message: "Images updated successfully",
      updatedFields: update,
      findProduct,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const getAllImagesData = async (req, res) => {
  try {
    const productid = req.query.productid;
    console.log("getAllImagesData", productid);
    if (!productid || productid === "undefined") {
      return res
        .status(400)
        .json({ success: false, message: "Id is Not valied" });
    }
    const findProductImg = await Products.findOne(
      { productid: Number(productid) },
      {
        image1: 1,
        image2: 1,
        image3: 1,
        image4: 1,
        image5: 1,
        image6: 1,
        image7: 1,
        _id: 0,
      },
    );
    if (!findProductImg) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Successfully Fetch Images",
      findProductImg,
    });
  } catch (err) {
    console.log(err);
  }
};

const getProductMetaData = async (req, res) => {
  try {
    const productid = req.query.productid;
    if (!productid) {
      return res
        .status(400)
        .json({ success: false, message: "Product Id Not Valied" });
    }
    const findProduct = await Products.findOne(
      { productid },
      { metaTitle: 1, metaKeywords: 1, metaDescription: 1 },
    );

    if (!findProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product Not Found" });
    }

    res.status(200).json({
      success: true,
      message: "Data Fetch Success",
      data: findProduct,
    });
  } catch (err) {
    console.log(err);
  }
};

const addProductMetaData = async (req, res) => {
  try {
    const { productid, metaData } = req.body;

    const metaTitle = metaData.map((item) => item.metaTitle);
    const metaKeywords = metaData.map((item) => item.metaKeywords);
    const metaDescription = metaData.map((item) => item.metaDescription);
    const findProduct = await Products.findOneAndUpdate(
      { productid },
      {
        $set: {
          metaTitle,
          metaKeywords,
          metaDescription,
        },
      },
      { new: true },
    );

    res.status(200).json({
      success: true,
      message: "Data Submited Successfully",
      data: findProduct,
    });
  } catch (err) {
    console.log(err);
  }
};

const updateProductMetaData = async (req, res) => {
  try {
    const { productid, metaData } = req.body;
    const metaTitle = metaData.map((item) => item.metaTitle);
    const metaKeywords = metaData.map((item) => item.metaKeywords);
    const metaDescription = metaData.map((item) => item.metaDescription);
    const findProduct = await Products.findOneAndUpdate(
      { productid },
      {
        $set: {
          metaTitle,
          metaKeywords,
          metaDescription,
        },
      },
      { new: true },
    );

    res.status(200).json({
      success: true,
      message: "Data Submited Successfully",
      data: findProduct,
    });
  } catch (err) {
    console.log(err);
  }
};

const setProductDiscount = async (req, res) => {
  try {
    const { productid, discStartDate, discEndDate, discType, discAmount } =
      req.body;
    console.log(productid, discStartDate, discEndDate, discType, discAmount);
    if (!productid) {
      return res
        .status(400)
        .json({ success: false, message: "Product ID was Not Defined" });
    }
    if (!discStartDate || !discEndDate || !discType || !discAmount) {
      return res
        .status(400)
        .json({ success: false, message: "Data Not Define" });
    }
    const findProduct = await Products.findOneAndUpdate(
      { productid },
      {
        $set: {
          discStartDate: discStartDate,
          discEndDate: discEndDate,
          discType: discType,
          discAmt: discAmount,
        },
      },
      { new: true },
    );
    if (!findProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product Not Found" });
    }
    res.status(200).json({
      success: true,
      message: "Discount Set SuccessFully",
      findProduct,
    });
  } catch (err) {
    console.log(err);
  }
};

const getProductDiscount = async (req, res) => {
  try {
    const { productid } = req.query;
    if (!productid) {
      return res
        .status(404)
        .json({ sucess: false, message: "Product Id Was Not Defined" });
    }
    const findProductDiscount = await Products.findOne({ productid }).select(
      "discStartDate discEndDate discType discAmt productid",
    );
    if (!findProductDiscount) {
      return res
        .status(404)
        .json({ success: false, message: "Product Not Found" });
    }
    res.status(200).json({
      success: true,
      message: "Fetch Discount Successfully",
      findProductDiscount,
    });
  } catch (err) {
    console.log(err);
  }
};

const addProductDescription = async (req, res) => {
  try {
    const {
      productid,
      productDescription,
      newArrival,
      featured,
      popular,
      special,
      deals,
      productType,
      kitDisplayType,
      kitQty,
      shippingMethod,
      shippingCharges,
      displayMethod,
      addOnCrossputti,
      bulletPoints,
    } = req.body;

    if (!productid) {
      return res
        .status(404)
        .json({ success: false, message: "Product Id Was Not Defines" });
    }

    const {
      bulletPoint1,
      bulletPoint2,
      bulletPoint3,
      bulletPoint4,
      bulletPoint5,
      bulletPoint6,
    } = bulletPoints;

    const findProduct = await Products.findOneAndUpdate(
      { productid },
      {
        $set: {
          productDescription: productDescription.trim(),

          featured: featured,
          special: special,
          deals: deals,
          popular: popular,
          newArrival: newArrival,

          productType: productType,
          kitDisplayType: kitDisplayType,
          kitQty: kitQty,
          shippingCharges: shippingCharges,
          shippingMethod: shippingMethod,
          displayType: displayMethod,

          bulletPt1: bulletPoint1.trim(),
          bulletPt2: bulletPoint2.trim(),
          bulletPt3: bulletPoint3.trim(),
          bulletPt4: bulletPoint4.trim(),
          bulletPt5: bulletPoint5.trim(),
          bulletPt6: bulletPoint6.trim(),
        },
      },
      { new: true },
    );
    if (!findProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product Not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Update Product Description" });
  } catch (err) {
    console.log(err);
  }
};

const getProductDescription = async (req, res) => {
  try {
    const { productid } = req.query;
    if (!productid) {
      return res
        .status(404)
        .json({ success: false, message: "Product Id not Defined" });
    }
    const findProductDesc = await Products.findOne({ productid }).select(
      "productid productDescription newArrival featured popular special deals productType kitDisplayType kitQty displayType shippingMethod shippingCharges bulletPt1 bulletPt2 bulletPt3 bulletPt4 bulletPt5 bulletPt6",
    );
    if (!findProductDesc) {
      return res
        .status(404)
        .json({ success: false, message: "Product Not Found" });
    }
    res.status(200).json({
      success: true,
      messgae: "Product Description Fetch Successfully",
      findProductDesc,
    });
  } catch (err) {
    console.log(err);
  }
};

const setProductPrice = async (req, res) => {
  try {
    const { productid, data } = req.body;
    const { infoProduct, size, color, skuCode, avlQty, MRP, Sale } = data;
    console.log(productid, data, avlQty);

    if (!productid) {
      return res
        .ststus(404)
        .json({ success: false, message: "Product Id Not Found" });
    }

    const findProduct = await Products.findOne({ productid }).select(
      "_id hsn paymentMethod weight",
    );

    if (!findProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product Not Found" });
    }
    const counter = await Counter.findOneAndUpdate(
      { name: "product_details_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );
    console.log(findProduct);
    const newProductDetails = new ProductsDetails({
      id: counter.seq,
      productId: findProduct._id,
      size: size,
      hsn: findProduct.hsn,
      weight: findProduct.weight,
      paymentMethod: findProduct.paymentMethod,
      salePrice: Sale,
      mrpPrice: MRP,
      skuCode: skuCode,
      avlQty: avlQty,
      kitLabel: infoProduct,
      colour: color,
    });

    await newProductDetails.save();

    const saveProductDescriptionId = await Products.findByIdAndUpdate(
      { _id: findProduct._id },
      {
        $set: { productDetailsObjId: newProductDetails._id },
      },
    );

    res.status(200).json({
      success: true,
      messgae: "Product Info Updated Successfully",
      newProductDetails,
      productid,
    });
  } catch (err) {
    console.log(err);
  }
};
const getProductPrice = async (req, res) => {
  try {
    const { productid } = req.query;

    if (!productid) {
      return res.status(200).json({
        success: true,
        findProDetails: null,
      });
    }

    const findProduct = await Products.findOne({
      productid: Number(productid),
    }).select("_id");

    if (!findProduct) {
      return res.status(200).json({
        success: true,
        findProDetails: null,
      });
    }

    const findProDetails = await ProductsDetails.findOne({
      productId: findProduct._id,
    });

    res.status(200).json({
      success: true,
      findProDetails: findProDetails || null,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
const updateProductPrice = async (req, res) => {
  try {
    const { productid, Data } = req.body;

    if (!productid) {
      return res
        .status(404)
        .json({ success: false, message: "Product Id not Defined" });
    }

    if (!Data || Data === "undefined") {
      return res
        .sataus(404)
        .json({ success: false, message: "Data Was Not Found For Update" });
    }
    const { infoProduct, size, color, avlQty, MRP, Sale } = Data;

    const findProduct = await Products.findOne({ productid }).select("_id");
    if (!findProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not Found" });
    }

    const findProductDetails = await ProductsDetails.findOneAndUpdate(
      { productId: findProduct._id },
      {
        $set: {
          kitLabel: infoProduct,
          size: size,
          colour: color,
          mrpPrice: MRP,
          avlQty,
          salePrice: Sale,
        },
      },
      { new: true },
    );

    res.status(200).json({
      success: true,
      message: "Data Updated Successfully",
      findProductDetails,
    });
  } catch (err) {
    console.log(err);
  }
};

const approvedProduct = async (req, res) => {
  try {
    const productId = req.query.productId;
    if (!productId) {
      return res
        .status(404)
        .json({ success: false, message: "Product ID Not valied" });
    } else {
      const findProductForUpdate = await Products.findOneAndUpdate(
        {
          productid: productId,
        },
        { $set: { verified: 1, rejected: 0 } },
        { new: true },
      );
      return res.status(200).json({
        success: true,
        message: "Product Approved",
        findProductForUpdate,
      });
    }
  } catch (err) {
    console.log(err);
    return res
      .ststus(500)
      .json({ success: false, message: `Not Successfull Error:${err}` });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const productId = req.query.productId;
    console.log(productId);
    if (!productId) {
      return res
        .status(404)
        .json({ success: false, message: "product id was Not Defined" });
    }
    const findProduct = await Products.findOneAndUpdate(
      { productid: productId },
      { $set: { active: "0" } },
      { new: true },
    );

    console.log(findProduct);

    if (!findProduct) {
      return res
        .status(404)
        .json({ success: false, message: "product Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "product Deleted Successsfully" });
  } catch (err) {
    console.log(err);
  }
};

const restoreProduct = async (req, res) => {
  try {
    const productId = req.query.productId;
    console.log(productId);
    if (!productId) {
      return res
        .status(404)
        .json({ success: false, message: "product id was Not Defined" });
    }
    const findProduct = await Products.findOneAndUpdate(
      { productid: productId },
      { $set: { active: "1" } },
      { new: true },
    );

    console.log(findProduct);

    if (!findProduct) {
      return res
        .status(404)
        .json({ success: false, message: "product Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "product Deleted Successsfully" });
  } catch (err) {
    console.log(err);
  }
};

const rejectProduct = async (req, res) => {
  try {
    const productId = req.query.productId;
    if (!productId) {
      return res
        .status(404)
        .json({ success: false, message: "Product ID Not valied" });
    } else {
      const findProductForUpdate = await Products.findOneAndUpdate(
        {
          productid: productId,
        },
        { $set: { verified: 0, rejected: 1 } },
        { new: true },
      );
      return res.status(200).json({
        success: true,
        message: "Product Approved",
        findProductForUpdate,
      });
    }
  } catch (err) {
    console.log(err);
    return res
      .ststus(500)
      .json({ success: false, message: `Not Successfull Error:${err}` });
  }
};

const getProductTemplate = async (req, res) => {
  try {
    // B. Create a new Workbook and Worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Primary Categories Data");

    // C. Define Headers and Keys
    worksheet.columns = [
      { header: "itemName", key: "itemName", width: 35 },
      { header: "skuCode", key: "skuCode", width: 20 },
      { header: "HSN", key: "hsn", width: 15 },
      { header: "childCategoryName", key: "childCategoryName", width: 35 },
      { header: "subCategoryName", key: "subCategoryName", width: 35 },
      { header: "CategoryName", key: "categoryName", width: 35 },
      { header: "primaryCategoryname", key: "primaryCategoryname", width: 35 },

      { header: "gender", key: "gender", width: 15 },
      { header: "paymentMethod", key: "paymentMethod", width: 20 },
      { header: "countryOfOrigin", key: "countryOfOrigin", width: 20 },
      { header: "weight", key: "weight", width: 10 },
      { header: "gstType", key: "gstType", width: 15 },

      { header: "metaTitle", key: "metaTitle", width: 20 },
      { header: "metaKeywords", key: "metaKeywords", width: 25 },
      { header: "metaDescription", key: "metaDescription", width: 25 },
      { header: "productDescription", key: "productDescription", width: 25 },

      { header: "discStartDate", key: "discStartDate", width: 15 },
      { header: "discEndDate", key: "discEndDate", width: 15 },
      { header: "discAmt", key: "discAmt", width: 15 },
      { header: "discountTitle", key: "discountTitle", width: 15 },
      { header: "discountCode", key: "discountCode", width: 15 },

      { header: "Quantity", key: "qty", width: 15 },
      { header: "avlQty", key: "avlQty", width: 15 },
      { header: "mrpPrice", key: "mrpPrice", width: 15 },
      { header: "salePrice", key: "salePrice", width: 15 },

      // 🟢 NEW FLAGS
      { header: "featured", key: "featured", width: 10 },
      { header: "special", key: "special", width: 10 },
      { header: "deals", key: "deals", width: 10 },
      { header: "popular", key: "popular", width: 10 },
      { header: "preorder", key: "preorder", width: 10 },
      { header: "productType", key: "productType", width: 15 },
      { header: "newArrival", key: "newArrival", width: 10 },

      // 🟢 BULLET POINTS
      { header: "bulletPt1", key: "bulletPt1", width: 25 },
      { header: "bulletPt2", key: "bulletPt2", width: 25 },
      { header: "bulletPt3", key: "bulletPt3", width: 25 },
      { header: "bulletPt4", key: "bulletPt4", width: 25 },
      { header: "bulletPt5", key: "bulletPt5", width: 25 },
      { header: "bulletPt6", key: "bulletPt6", width: 25 },
    ];

    // E. Set Response Headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="product_export_${Date.now()}.xlsx"`,
    );

    // F. Stream the Workbook to the Response
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error generating XLSX:", error);
    res.status(500).send("Error downloading file: " + error.message);
  }
};

const uploadBulkProducts = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }

    const workbook = new ExcelJS.Workbook();

    // ✅ Use file path, not buffer
    await workbook.csv.readFile(req.file.path);

    const worksheet = workbook.worksheets[0];
    const rows = [];

    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;

      const rowData = {};
      worksheet.getRow(1).eachCell((cell, colNumber) => {
        rowData[cell.value] = row.getCell(colNumber).value;
      });

      rows.push(rowData);
    });

    for (const row of rows) {
      try {
        await addNewBulkProductDetails(row);
      } catch (err) {
        console.error("Failed for row:", row.itemName, err.message);
      }
    }
    res.status(201).json({
      success: true,
      message: "Bulk categories created",
      count: rows.length,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to read CSV" });
  }
};

const getBulkImgUploadData = async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const skip = (page - 1) * limit;

    const query = {
      verified: 1,
      $or: [
        { image1: { $in: ["", null] } },
        { image2: { $in: ["", null] } },
        { image3: { $in: ["", null] } },
        { image4: { $in: ["", null] } },
        { image5: { $in: ["", null] } },
        { image6: { $in: ["", null] } },
        { image7: { $in: ["", null] } },
      ],
    };

    if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);
      end.setHours(23, 59, 59, 999);
      query.createdOn = { $gte: start, $lte: end };
    }

    const [data, total] = await Promise.all([
      ProductsDetails.find()
        .populate({
          path: "productId",
          match: query,
        })
        .skip(skip)
        .limit(limit)
        .lean(),

      ProductsDetails.countDocuments(),
    ]);

    const filtered = data.filter((d) => d.productId !== null);
    const totalPages = Math.ceil(total / limit);
    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      count: filtered.length,
      data: filtered,
    });
  } catch (error) {
    console.error("Bulk image upload fetch failed:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch bulk image upload data",
    });
  }
};

const uploadSingleImg = async (req, res) => {
  try {
    const { imageNo, productId } = req.body;
    console.log("Updating:", imageNo, "for product:", productId);
    const imageFilePath = req.file ? req.file.path : null;
    const cleanPath = imageFilePath?.replace(basePath, "") || null;
    if (!imageFilePath) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }

    const findProduct = await Products.findOneAndUpdate(
      { productId },
      {
        $set: {
          [imageNo]: cleanPath,
        },
      },
      { new: true },
    );

    if (!findProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product Not Found" });
    }

    res
      .status(201)
      .json({ success: true, message: "Image Uploaded", data: findProduct });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const searchProductBySKUCode = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          skuCode: { $regex: query, $options: "i" },
        },
      ];
    }
    const getData = await ProductsDetails.find(filter)
      .populate({
        path: "productId",
        verified: 1,
      })
      .limit(50);

    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

const uploadMultipleImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No files uploaded" });
    }
    const uploaded = req.files.map((f) => f.path.replace(basePath, "") || "");
    const updated = [];

    for (const filePath of uploaded) {
      const { sku, imageKey } = extractSkuAndImageKey(filePath);

      if (!sku || !imageKey) {
        console.warn("Skipping invalid file:", filePath);
        continue;
      }

      // 1️⃣ Find product details and populate product
      const productDetails = await ProductsDetails.findOne({
        skuCode: sku,
      }).populate("productId");

      if (!productDetails || !productDetails.productId) {
        console.warn(`Product not found for SKU: ${sku}`);
        continue;
      }

      // 2️⃣ Update product image field dynamically
      const productId = productDetails.productId._id;

      const updatedProduct = await Products.findByIdAndUpdate(
        productId,
        { $set: { [imageKey]: filePath } },
        { new: true },
      );

      updated.push({
        sku,
        imageKey,
        filePath,
        productId,
      });
    }

    return res.json({
      success: true,
      message: "Images uploaded & assigned",
      updated,
    });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ success: false, message: "Upload failed" });
  }
};

export {
  getAllProductsWithDetails,
  addNewProductDetails,
  getPendingProducts,
  getProductDataForEdit,
  updateProductDetails,
  uploadImagesOfProduct,
  getAllImagesData,
  getProductMetaData,
  addProductMetaData,
  updateProductMetaData,
  setProductDiscount,
  getProductDiscount,
  addProductDescription,
  getProductDescription,
  setProductPrice,
  getProductPrice,
  updateProductPrice,
  deleteProduct,
  approvedProduct,
  getProductTemplate,
  uploadBulkProducts,
  getBulkImgUploadData,
  uploadSingleImg,
  searchProductBySKUCode,
  uploadMultipleImages,
  rejectProduct,
  restoreProduct,
  getAllRejectProductsWithDetails,
  getAllRestoreProductsWithDetails,
};
const addNewBulkProductDetails = async (row) => {
  try {
    // 1️⃣ Destructure
    const {
      itemName,
      primaryCategoryname,
      CategoryName,
      subCategoryName,
      childCategoryName,
      paymentMethod,
      countryOfOrigin,
      weight,
      HSN,
      gender,
      productDescription,
      featured = 0,
      special = 0,
      deals = 0,
      popular = 0,
      preorder = 0,
      productType = "Single",
      newArrival = 0,
      bulletPt1,
      bulletPt2,
      bulletPt3,
      bulletPt4,
      bulletPt5,
      bulletPt6,
      skuCode,
      discStartDate,
      discEndDate,
      discType,
      discAmt,
      discountTitle,
      discountCode,
      avlQty = 0,
      mrpPrice = 0,
      salePrice = 0,
    } = row;

    // 2️⃣ Validate required fields
    const required = {
      itemName,
      primaryCategoryname,
      CategoryName,
      subCategoryName,
      childCategoryName,
    };

    for (const [key, value] of Object.entries(required)) {
      if (!value) {
        throw new Error(`Missing required field: ${key}`);
      }
    }

    // 3️⃣ Fetch all references & counters in parallel
    const [
      counterProduct,
      counterDetails,
      counterDiscount,
      primaryCategory,
      category,
      subCategory,
      childCategory,
    ] = await Promise.all([
      Counter.findOneAndUpdate(
        { name: "product_id" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true },
      ),
      Counter.findOneAndUpdate(
        { name: "product_details_id" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true },
      ),
      Counter.findOneAndUpdate(
        { name: "discount_id" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true },
      ),

      PrimaryCategorySchema.findOne({
        primaryCategoriesName: primaryCategoryname,
      }),
      CategoriesSchema.findOne({ categoryName: CategoryName }),
      subCategorySchema.findOne({ subCategoryName }),
      childCategorySchema.findOne({ childCategoryName }),
    ]);

    if (!primaryCategory || !category || !subCategory || !childCategory) {
      throw new Error(`Category hierarchy not found for "${itemName}"`);
    }

    // 4️⃣ Create Product
    const product = await Products.create({
      productId: counterProduct.seq,
      itemName,
      hsn: HSN,
      weight,
      gender,
      productDescription,
      paymentMethod,
      countryOfOrigin,

      primaryCategoryName: primaryCategoryname,
      primaryCategoryId: primaryCategory._id,

      categoryName: CategoryName,
      categoryId: category._id,

      subCategoryName,
      subCategoryId: subCategory._id,

      childCategoryName,
      childCategoryId: childCategory._id,

      featured,
      special,
      deals,
      popular,
      preorder,
      productType,
      newArrival,

      bulletPt1,
      bulletPt2,
      bulletPt3,
      bulletPt4,
      bulletPt5,
      bulletPt6,

      serviceId: 17,
      branchId: 1,
      companyId: 1,
      createdOn: new Date(),
    });

    // 5️⃣ Create Product Details
    await ProductsDetails.create({
      id: counterDetails.seq,
      productId: product._id,
      hsn: HSN,
      weight,
      paymentMethod,
      salePrice,
      mrpPrice,
      skuCode,
      avlQty,
    });

    await Products.findByIdAndUpdate(
      { _id: product._id },
      {
        $set: { productDetailsObjId: ProductsDetails._id },
      },
    );

    // 6️⃣ Create Discount ONLY if all discount fields exist
    if (
      discStartDate &&
      discEndDate &&
      discAmt &&
      discountTitle &&
      discountCode
    ) {
      const applicableFrom = parseDDMMYYYY(discStartDate);
      const applicableTo = parseDDMMYYYY(discEndDate);

      if (!applicableFrom || !applicableTo) {
        throw new Error(`Invalid discount date for product "${itemName}"`);
      }

      await Discount.create({
        id: counterDiscount.seq,
        discountTitle,
        discountCode,
        discountType: "Rs.",
        discountApplyBy: "All",
        applicableFrom,
        applicableTo,
        discountValue: discAmt,
        applicableLimit: discAmt,
        applicableUpto: discAmt,
      });
    }

    return { success: true, productId: product.productid };
  } catch (error) {
    console.error(
      `❌ Bulk insert failed for "${row?.itemName}":`,
      error.message,
    );
    throw error;
  }
};

function parseDDMMYYYY(dateStr) {
  if (!dateStr) return null;

  if (dateStr instanceof Date && !isNaN(dateStr)) {
    return dateStr;
  }

  if (typeof dateStr === "string") {
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const [dd, mm, yyyy] = parts;
      return new Date(`${yyyy}-${mm}-${dd}`);
    }
  }

  return null;
}
function extractSkuAndImageKey(inputPath) {
  // console.log("Input filename:", inputPath);

  // 1. Remove directories (Windows + Unix)
  const baseName = inputPath.split(/[\\/]/).pop();
  // console.log("Base filename:", baseName);

  // 2. Remove extension
  const nameWithoutExt = baseName.replace(/\.[^/.]+$/, "");
  // console.log("Without extension:", nameWithoutExt);

  // 3. Remove timestamp prefix
  const noTimestamp = nameWithoutExt.replace(/^\d+-/, "");
  // console.log("Without timestamp:", noTimestamp);

  // 4. Split sku and image key
  const lastDashIndex = noTimestamp.lastIndexOf("-");
  if (lastDashIndex === -1) {
    return { sku: null, imageKey: null };
  }

  const sku = noTimestamp.substring(0, lastDashIndex);
  const imageKey = noTimestamp.substring(lastDashIndex + 1);

  console.log("Extracted sku:", sku);
  console.log("Extracted imageKey:", imageKey);

  return { sku, imageKey };
}

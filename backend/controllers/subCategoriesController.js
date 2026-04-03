import subCategorySchema from "../modules/subCategories.js";
import CategoriesSchema from "../modules/categories.js";
import PrimaryCategorySchema from "../modules/primaryCategories.js";
import ExcelJS from "exceljs";
import { basePath } from "../utils/basePath.js";
import Counter from "../modules/counter.js";

const getActiveSubCategoriesData = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // 2️⃣ Build aggregation pipeline
    const pipeline = [
      // Optional: Filter only active/visible subcategories
      // { $match: { active: "1", sow: "1" } },
      { $match: { active: "1" } },

      // 👇 JOIN with PrimaryCategory collection
      {
        $lookup: {
          from: "primaryCategories", // 👈 Exact collection name in MongoDB (usually lowercase + plural)
          localField: "primaryCategoryId", // Field in subCategory
          foreignField: "_id", // Field in primarycategories
          as: "primaryCategory", // Output array field
        },
      },

      // 👇 Unwind the array (since one sub belongs to one primary)
      // Makes primaryCategory an object instead of array
      {
        $unwind: { path: "$primaryCategory", preserveNullAndEmptyArrays: true },
      },

      // 👇 Optional: Project only needed fields from primary
      {
        $addFields: {
          primaryCategoryName: "$primaryCategory.primaryCategoriesName",
          // Add more if needed: primaryCategoryImage: "$primaryCategory.image", etc.
        },
      },
      // 👇 JOIN with PrimaryCategory collection
      {
        $lookup: {
          from: "categories", // 👈 Exact collection name in MongoDB (usually lowercase + plural)
          localField: "categoryId", // Field in subCategory
          foreignField: "_id", // Field in primarycategories
          as: "Category", // Output array field
        },
      },

      // 👇 Unwind the array (since one sub belongs to one primary)
      // Makes primaryCategory an object instead of array
      {
        $unwind: { path: "$Category", preserveNullAndEmptyArrays: true },
      },

      // 👇 Optional: Project only needed fields from primary
      {
        $addFields: {
          CategoryName: "$Category.categoryName",
          // Add more if needed: primaryCategoryImage: "$primaryCategory.image", etc.
        },
      },
      // 👇 Sort by sortOrder
      { $sort: { sortOrder: 1 } },

      // 👇 Facet for pagination (efficient: one query for count + data)
      {
        $facet: {
          metadata: [{ $count: "total" }],
          data: [{ $skip: skip }, { $limit: limit }],
        },
      },

      // 👇 Format the output
      {
        $project: {
          total: { $arrayElemAt: ["$metadata.total", 0] },
          data: 1,
        },
      },

      // 👇 Handle empty case
      {
        $addFields: {
          total: { $ifNull: ["$total", 0] },
          totalPages: {
            $ceil: { $divide: [{ $ifNull: ["$total", 0] }, limit] },
          },
          page,
          limit,
        },
      },
    ];

    const result = await subCategorySchema.aggregate(pipeline).exec();

    const response = result[0] || {
      page,
      limit,
      total: 0,
      totalPages: 0,
      data: [],
    };

    // Optional: Remove the full primaryCategory object if you only want name
    // response.data = response.data.map(item => {
    //   delete item.primaryCategory;
    //   return item;
    // });

    res.json(response);
  } catch (err) {
    console.error("Error fetching subcategories:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getRestoreSubCategoriesData = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // 2️⃣ Build aggregation pipeline
    const pipeline = [
      // Optional: Filter only active/visible subcategories
      // { $match: { active: "0", sow: "1" } },
      { $match: { active: "0" } },

      // 👇 JOIN with PrimaryCategory collection
      {
        $lookup: {
          from: "primaryCategories", // 👈 Exact collection name in MongoDB (usually lowercase + plural)
          localField: "primaryCategoryId", // Field in subCategory
          foreignField: "_id", // Field in primarycategories
          as: "primaryCategory", // Output array field
        },
      },

      // 👇 Unwind the array (since one sub belongs to one primary)
      // Makes primaryCategory an object instead of array
      {
        $unwind: { path: "$primaryCategory", preserveNullAndEmptyArrays: true },
      },

      // 👇 Optional: Project only needed fields from primary
      {
        $addFields: {
          primaryCategoryName: "$primaryCategory.primaryCategoriesName",
          // Add more if needed: primaryCategoryImage: "$primaryCategory.image", etc.
        },
      },

      // 👇 Sort by sortOrder
      { $sort: { sortOrder: 1 } },

      // 👇 Facet for pagination (efficient: one query for count + data)
      {
        $facet: {
          metadata: [{ $count: "total" }],
          data: [{ $skip: skip }, { $limit: limit }],
        },
      },

      // 👇 Format the output
      {
        $project: {
          total: { $arrayElemAt: ["$metadata.total", 0] },
          data: 1,
        },
      },

      // 👇 Handle empty case
      {
        $addFields: {
          total: { $ifNull: ["$total", 0] },
          totalPages: {
            $ceil: { $divide: [{ $ifNull: ["$total", 0] }, limit] },
          },
          page,
          limit,
        },
      },
    ];

    const result = await subCategorySchema.aggregate(pipeline).exec();

    const response = result[0] || {
      page,
      limit,
      total: 0,
      totalPages: 0,
      data: [],
    };

    // Optional: Remove the full primaryCategory object if you only want name
    // response.data = response.data.map(item => {
    //   delete item.primaryCategory;
    //   return item;
    // });

    res.json(response);
  } catch (err) {
    console.error("Error fetching subcategories:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createSubCategory = async (req, res) => {
  try {
    const {
      subCategoryName,
      active,
      homePage,
      showOnWebsite,
      renderImage,
      sortOrder,
      selectCategory,
      selectPrimaryCategory,
      description,
    } = req.body;
    const imageFilePath = req.file ? req.file.path : null;
    const path = imageFilePath?.replace(basePath, "");

    // Validate required fields
    if (!subCategoryName || !selectCategory || !selectPrimaryCategory) {
      return res.status(400).json({
        success: false,
        message: "SubCategory name and Primary Category are required",
      });
    }

    // Step 1: Find the Primary Category by name and get its _id
    const categoryDetails = await CategoriesSchema.findOne({
      categoryName: selectCategory,
    });
    // Step 1: Find the Primary Category by name and get its _id
    const primaryCategoryDetails = await PrimaryCategorySchema.findOne({
      primaryCategoriesName: selectPrimaryCategory,
    });

    if (!categoryDetails) {
      return res.status(404).json({
        success: false,
        message: `category "${categoryDetails}" not found or inactive`,
      });
    }

    // Step 2: Get auto-increment id (your custom integer id)
    const counter = await Counter.findOneAndUpdate(
      { name: "subcategory_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );

    // Step 3: Create new SubCategory with correct ObjectId reference
    const newSubCategory = new subCategorySchema({
      id: counter.seq, // your custom integer id
      subCategoryName,
      description: description || "",
      image: path,
      active: active || "1",
      sow: showOnWebsite || "1",
      renderingImg: renderImage || "",
      sortOrder: sortOrder || "0",
      homePage: homePage || "0",
      loginReq: "0",

      // THIS IS THE KEY LINE: Save the ObjectId, not the name!
      categoryName: categoryDetails.categoryName || "",
      categoryId: categoryDetails._id, // ← Correct reference
      primaryCategoryname: primaryCategoryDetails.primaryCategoriesName || "",
      primaryCategoryId: primaryCategoryDetails._id,
      createdOn: new Date(),
      branchId: 1,
      companyId: 1,
    });

    await newSubCategory.save();

    res.status(201).json({
      success: true,
      message: "SubCategory created successfully",
      data: newSubCategory,
    });
  } catch (err) {
    console.log(err);
  }
};

const getSinglSubCategoryDetail = async (req, res) => {
  try {
    const id = parseInt(req.query.id);

    // 2️⃣ Build aggregation pipeline
    // const pipeline = [
    //   { $match: { id: id } },
    //   // Optional: Filter only active/visible subcategories

    //   // 👇 JOIN with PrimaryCategory collection
    //   {
    //     $lookup: {
    //       from: "primaryCategories", // 👈 Exact collection name in MongoDB (usually lowercase + plural)
    //       localField: "primaryCategoryId", // Field in subCategory
    //       foreignField: "_id", // Field in primarycategories
    //       as: "primaryCategory", // Output array field
    //     },
    //   },

    //   // 👇 Unwind the array (since one sub belongs to one primary)
    //   // Makes primaryCategory an object instead of array
    //   {
    //     $unwind: { path: "$primaryCategory", preserveNullAndEmptyArrays: true },
    //   },

    //   // 👇 Optional: Project only needed fields from primary
    //   {
    //     $addFields: {
    //       primaryCategoryName: "$primaryCategory.primaryCategoriesName",
    //       // Add more if needed: primaryCategoryImage: "$primaryCategory.image", etc.
    //     },
    //   },
    // ];

    const result = await subCategorySchema
      .findOne({ id: id })
      .populate("primaryCategoryId");

    res.json(result);
  } catch (err) {
    console.log(err);
  }
};

const updateSubCategory = async (req, res) => {
  try {
    const {
      id,
      subCategoryName,
      imagefile,
      sortOrder,
      description,
      active,
      homePage,
      showOnWebsite,
      renderImage,
      selectPimaryCategory,
    } = req.body;

    const imageFilePath = req.file ? req.file.path : null;
    const path = imageFilePath?.replace(basePath, "");

    const updateData = {
      subCategoryName,
      imagefile,
      sortOrder,
      description,
      active,
      homePage,
      showOnWebsite,
      renderImage,
      selectPimaryCategory,
    };

    // Only update image if a new file uploaded
    if (imageFilePath) {
      updateData.image = path;
    }

    const getData = await subCategorySchema.findOneAndUpdate(
      { id: id },
      { $set: updateData },
      { new: true }, // return updated document
    );

    res.json({ success: true, getData });
  } catch (err) {
    console.log(err);
  }
};

const deleteSubCategory = async (req, res) => {
  try {
    const { id } = req.body;
    const getData = await subCategorySchema.findOneAndUpdate(
      { id: id },
      { $set: { active: "0" } },
      { new: true }, // return updated document
    );

    res.json({ success: true, getData });
  } catch (err) {
    console.log(err);
  }
};

const getSearchSubCategory = async (req, res) => {
  try {
    const { query, page = 1, limit = 20 } = req.query;

    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 20;
    const skip = (pageNum - 1) * limitNum;

    // Build the aggregation pipeline

    // 🔍 Step 1: Text search on subCategoryName if query exist

    // 2️⃣ Build aggregation pipeline
    const pipeline = [
      // Optional: Filter only active/visible subcategories
      // { $match: { active: "1", sow: "1" } },
      {
        $match: {
          subCategoryName: { $regex: query.trim(), $options: "i" },
          active: "1",
        },
      },
      // 👇 JOIN with PrimaryCategory collection
      {
        $lookup: {
          from: "primaryCategories", // 👈 Exact collection name in MongoDB (usually lowercase + plural)
          localField: "primaryCategoryId", // Field in subCategory
          foreignField: "_id", // Field in primarycategories
          as: "primaryCategory", // Output array field
        },
      },

      // 👇 Unwind the array (since one sub belongs to one primary)
      // Makes primaryCategory an object instead of array
      {
        $unwind: { path: "$primaryCategory", preserveNullAndEmptyArrays: true },
      },

      // 👇 Optional: Project only needed fields from primary
      {
        $addFields: {
          primaryCategoryName: "$primaryCategory.primaryCategoriesName",
          // Add more if needed: primaryCategoryImage: "$primaryCategory.image", etc.
        },
      },

      // 👇 Sort by sortOrder
      { $sort: { sortOrder: 1 } },

      // 👇 Facet for pagination (efficient: one query for count + data)
      {
        $facet: {
          metadata: [{ $count: "total" }],
          data: [{ $skip: skip }, { $limit: limit }],
        },
      },

      // 👇 Format the output
      {
        $project: {
          total: { $arrayElemAt: ["$metadata.total", 0] },
          data: 1,
        },
      },

      // 👇 Handle empty case
      {
        $addFields: {
          total: { $ifNull: ["$total", 0] },
          totalPages: {
            $ceil: { $divide: [{ $ifNull: ["$total", 0] }, limit] },
          },
          page,
          limit,
        },
      },
    ];

    const result = await subCategorySchema.aggregate(pipeline).exec();
    console.log(result);
    res.json(result);
  } catch (error) {
    console.error("Search SubCategory API Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const getSubCategories = async (req, res) => {
  try {
    const categoryName = req.query.categoryName?.trim();
    console.log("Category:", categoryName);

    // 1️⃣ Validate input
    if (!categoryName) {
      return res.status(400).json({
        success: false,
        message: "categoryName is required",
      });
    }

    // 2️⃣ Find category safely
    const category = await CategoriesSchema.findOne({
      categoryName,
    });

    // 3️⃣ If category not found
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // 4️⃣ Fetch subcategories
    const getAll = await subCategorySchema.find({
      categoryId: category._id,
    });

    return res.json({
      success: true,
      getAll,
    });
  } catch (err) {
    console.error("getSubCategories error:", err);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const downloadSubCategoriesTemplate = async (req, res) => {
  try {
    // B. Create a new Workbook and Worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Primary Categories Data");

    // C. Define Headers and Keys
    worksheet.columns = [
      {
        header: "subCategoryName",
        key: "subCategoryName",
        width: 35,
      },
      {
        header: "CategoryName",
        key: "categoryName",
        width: 35,
      },
      {
        header: "primaryCategoryname",
        key: "primaryCategoryname",
        width: 35,
      },

      { header: "SortOrder", key: "sortOrder", width: 15 },
      { header: "Description", key: "description", width: 40 },
      { header: "Active", key: "active", width: 10 },
    ];

    // E. Set Response Headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="subcategories_export_${Date.now()}.xlsx"`,
    );

    // F. Stream the Workbook to the Response
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error generating XLSX:", error);
    res.status(500).send("Error downloading file: " + error.message);
  }
};

const uploadBulkSubCategories = async (req, res) => {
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

    if (!Array.isArray(rows) || rows.length === 0) {
      return res.status(400).json({ success: false, message: "No data found" });
    }

    const inserted = [];
    const skipped = [];

    for (const row of rows) {
      const subCategoryName = row.subCategoryName?.trim();
      const selectCategory = row.CategoryName?.trim();
      const selectPrimaryCategory = row.primaryCategoryname?.trim();
      const sortOrder = Number(row.SortOrder) || 0;
      const description = row.Description || "";
      const active = Number(row.Active);

      if (!subCategoryName || !selectCategory || !selectPrimaryCategory) {
        skipped.push({ row, reason: "Missing required fields" });
        continue;
      }

      const categoryDetails = await CategoriesSchema.findOne({
        categoryName: selectCategory,
      });

      const primaryCategoryDetails = await PrimaryCategorySchema.findOne({
        primaryCategoriesName: selectPrimaryCategory,
      });

      if (!categoryDetails || !primaryCategoryDetails) {
        skipped.push({
          row,
          reason: "Category or Primary Category not found",
        });
        continue;
      }

      const counter = await Counter.findOneAndUpdate(
        { name: "subcategory_id" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true },
      );

      const newSubCategory = new subCategorySchema({
        id: counter.seq,
        subCategoryName,
        description,
        active,
        sortOrder,

        categoryName: categoryDetails.categoryName,
        categoryId: categoryDetails._id,
        primaryCategoryname: primaryCategoryDetails.primaryCategoriesName,
        primaryCategoryId: primaryCategoryDetails._id,

        createdOn: new Date(),
        branchId: 1,
        companyId: 1,
      });

      await newSubCategory.save();
      inserted.push(newSubCategory);
    }

    res.json({
      success: true,
      message: "Bulk subcategory upload complete",
      count: inserted.length,
      skipped: skipped.length,
      skippedRows: skipped,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Bulk upload failed" });
  }
};

export {
  getActiveSubCategoriesData,
  getRestoreSubCategoriesData,
  getSubCategories,
  createSubCategory,
  getSinglSubCategoryDetail,
  updateSubCategory,
  deleteSubCategory,
  getSearchSubCategory,
  downloadSubCategoriesTemplate,
  uploadBulkSubCategories,
};

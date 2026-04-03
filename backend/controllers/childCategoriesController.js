import subCategorySchema from "../modules/subCategories.js";
import PrimaryCategorySchema from "../modules/primaryCategories.js";
import childCategorySchema from "../modules/childCategories.js";
import CategoriesSchema from "../modules/categories.js";
import ExcelJS from "exceljs";

import Counter from "../modules/counter.js";

const getChildCategoriesData = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // 2️⃣ Build aggregation pipeline
    const pipeline = [
      // Optional: Filter only active/visible subcategories
      // { $match: { active: "1", sow: "1" } },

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

      {
        $lookup: {
          from: "subcategories", // 👈 Exact collection name in MongoDB (usually lowercase + plural)
          localField: "subCategoryId", // Field in subCategory
          foreignField: "_id", // Field in primarycategories
          as: "subCategory", // Output array field
        },
      },

      // 👇 Unwind the array (since one sub belongs to one primary)
      // Makes primaryCategory an object instead of array
      {
        $unwind: { path: "$subCategory", preserveNullAndEmptyArrays: true },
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

    const result = await childCategorySchema.aggregate(pipeline).exec();

    const response = result[0] || {
      page,
      limit,
      total: 0,
      totalPages: 0,
      data: [],
    };

    res.json(response);
  } catch (err) {
    console.log(err);
  }
};

const createChildCategory = async (req, res) => {
  try {
    const {
      childCategoryName,
      subCategoryName,
      primaryCategoryName,
      imagefile,
      sortOrder,
      description,
      active,
      homePage,
      showOnWebsite,
      renderImage,
      selectCategory,
    } = req.body;
    const imageFilePath = req.file ? req.file.path : null;
    const path = imageFilePath?.replace(/cms[\\/]/g, "");

    // Validate required fields
    if (!subCategoryName || !primaryCategoryName) {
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
    const primaryCategory = await PrimaryCategorySchema.findOne({
      primaryCategoriesName: primaryCategoryName,
    });

    const subCategory = await subCategorySchema.findOne({
      subCategoryName: subCategoryName,
    });

    if (!primaryCategory) {
      return res.status(404).json({
        success: false,
        message: `Primary category "${primaryCategoryName}" not found or inactive`,
      });
    }
    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: `Sub category "${subCategoryName}" not found or inactive`,
      });
    }

    // Step 2: Get auto-increment id (your custom integer id)
    const counter = await Counter.findOneAndUpdate(
      { name: "childcategory_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );

    // Step 3: Create new SubCategory with correct ObjectId reference
    const newChildCategory = new childCategorySchema({
      id: counter.seq, // your custom integer id
      childCategoryName: childCategoryName,
      description: description || "",
      image: path,
      active: active || "1",
      sow: showOnWebsite || "1",
      renderingImg: renderImage || "",
      sortOrder: sortOrder || "0",
      homePage: homePage || "0",
      loginReq: "0",

      // THIS IS THE KEY LINE: Save the ObjectId, not the name!
      subCategoryname: subCategory.subCategoryName || "",
      subCategoryId: subCategory._id,

      categoryName: categoryDetails.categoryName || "",
      categoryId: categoryDetails._id,

      primaryCategoryname: primaryCategory.primaryCategoriesName || "",
      primaryCategoryId: primaryCategory._id, // ← Correct reference

      // Audit fields
      createdOn: new Date(),
      branchId: 1,
      companyId: 1,
    });

    await newChildCategory.save();

    res.status(201).json({
      success: true,
      message: "ChildCategory created successfully",
      data: newChildCategory,
    });
  } catch (err) {
    console.log(err);
  }
};

const deleteChildCategory = async (req, res) => {
  try {
    const { id } = req.body;
    const getData = await childCategorySchema.findOneAndUpdate(
      { id: id },
      { $set: { active: "0" } },
      { new: true }, // return updated document
    );

    res.json({ success: true, getData });
  } catch (err) {
    console.log(err);
  }
};

const getSinglChildCategoryDetail = async (req, res) => {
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
    //   {
    //     $lookup: {
    //       from: "subcategories", // 👈 Exact collection name in MongoDB (usually lowercase + plural)
    //       localField: "subCategoryId", // Field in subCategory
    //       foreignField: "_id", // Field in primarycategories
    //       as: "subCategory", // Output array field
    //     },
    //   },

    //   // 👇 Unwind the array (since one sub belongs to one primary)
    //   // Makes primaryCategory an object instead of array
    //   {
    //     $unwind: { path: "$subCategory", preserveNullAndEmptyArrays: true },
    //   },

    //   // 👇 Optional: Project only needed fields from primary
    //   {
    //     $addFields: {
    //       primaryCategoryName: "$primaryCategory.primaryCategoriesName",
    //       // Add more if needed: primaryCategoryImage: "$primaryCategory.image", etc.
    //     },
    //   },
    //   // 👇 Optional: Project only needed fields from primary
    //   {
    //     $addFields: {
    //       subCategoryName: "$subCategory.subCategoryName",
    //       // Add more if needed: primaryCategoryImage: "$primaryCategory.image", etc.
    //     },
    //   },
    // ];

    // const result = await childCategorySchema.aggregate(pipeline).exec();
    const result = await childCategorySchema.findOne({ id: id });

    res.json(result);
  } catch (err) {
    console.log(err);
  }
};

const updateChildCategory = async (req, res) => {
  try {
    const {
      id,
      childCategoryName,
      subCategoryName,
      primaryCategoryName,
      imagefile,
      sortOrder,
      description,
      active,
      homePage,
      showOnWebsite,
      renderImage,
    } = req.body;
    const imageFilePath = req.file ? req.file.path : null;
    const path = imageFilePath?.replace(/cms[\\/]/g, "");

    // Validate required fields
    if (!subCategoryName || !primaryCategoryName) {
      return res.status(400).json({
        success: false,
        message: "SubCategory name and Primary Category are required",
      });
    }

    // Step 1: Find the Primary Category by name and get its _id
    const primaryCategory = await PrimaryCategorySchema.findOne({
      primaryCategoriesName: primaryCategoryName,
    });

    const subCategory = await subCategorySchema.findOne({
      subCategoryName: subCategoryName,
    });

    if (!primaryCategory) {
      return res.status(404).json({
        success: false,
        message: `Primary category "${primaryCategoryName}" not found or inactive`,
      });
    }
    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: `Sub category "${subCategoryName}" not found or inactive`,
      });
    }

    console.log("Found Categories:", subCategory._id, primaryCategory._id);

    const updateData = {
      description,
      image: path,
      active,
      sow: showOnWebsite,
      childCategoryName: childCategoryName,
      subCategoryName: subCategoryName,
      renderingImg: renderImage,
      sortOrder,
      homePage,
      subCategoryId: subCategory._id,
      primaryCategoryId: primaryCategory._id,
    };

    if (imageFilePath) {
      updateData.image = path;
    } else {
      updateData.image = "assets/img/no-image.png";
    }

    const getData = await childCategorySchema.findOneAndUpdate(
      { id: id },
      { $set: updateData },
      { new: true }, // return updated document
    );

    res.json({ success: true, getData });
  } catch (err) {
    console.log(err);
  }
};

const getSearchChildCategory = async (req, res) => {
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
          childCategoryName: { $regex: query.trim(), $options: "i" },
        },
      },
      // 👇 JOIN with PrimaryCategory collection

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
      {
        $lookup: {
          from: "subcategories", // 👈 Exact collection name in MongoDB (usually lowercase + plural)
          localField: "subCategoryId", // Field in subCategory
          foreignField: "_id", // Field in primarycategories
          as: "subCategory", // Output array field
        },
      },

      // 👇 Unwind the array (since one sub belongs to one primary)
      // Makes primaryCategory an object instead of array
      {
        $unwind: { path: "$subCategory", preserveNullAndEmptyArrays: true },
      },

      // 👇 Optional: Project only needed fields from primary
      {
        $addFields: {
          primaryCategoryName: "$primaryCategory.primaryCategoriesName",
          // Add more if needed: primaryCategoryImage: "$primaryCategory.image", etc.
        },
      },
      // 👇 Optional: Project only needed fields from primary
      {
        $addFields: {
          subCategoryName: "$subCategory.subCategoryName",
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

    const result = await childCategorySchema.aggregate(pipeline).exec();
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

const getAllChildCategories = async (req, res) => {
  try {
    const subCategoryName = req.query.subCategoryName?.trim();
    console.log("SubCategory:", subCategoryName);

    // 1️⃣ Validate input
    if (!subCategoryName) {
      return res.status(400).json({
        success: false,
        message: "subCategoryName is required",
      });
    }

    // 2️⃣ Find subcategory safely
    const subCategory = await subCategorySchema.findOne({
      subCategoryName,
    });

    // 3️⃣ If not found
    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: "SubCategory not found",
      });
    }

    // 4️⃣ Fetch child categories
    const getAll = await childCategorySchema.find({
      subCategoryId: subCategory._id,
    });

    return res.json({
      success: true,
      getAll,
    });
  } catch (err) {
    console.error("getAllChildCategories error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

const downloadChildCategoriesTemplate = async (req, res) => {
  try {
    // B. Create a new Workbook and Worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Primary Categories Data");

    // C. Define Headers and Keys
    worksheet.columns = [
      {
        header: "childCategoryName",
        key: "childCategoryName",
        width: 35,
      },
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
      `attachment; filename="childcategories_export_${Date.now()}.xlsx"`,
    );

    // F. Stream the Workbook to the Response
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error generating XLSX:", error);
    res.status(500).send("Error downloading file: " + error.message);
  }
};

const uploadBulkChildCategories = async (req, res) => {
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
      const childCategoryName = row.childCategoryName?.trim();
      const subCategoryName = row.subCategoryName?.trim();
      const selectCategory = row.CategoryName?.trim();
      const primaryCategoryName = row.primaryCategoryname?.trim();
      const sortOrder = Number(row.SortOrder) || 0;
      const description = row.Description || "";
      const active = Number(row.Active);

      if (
        !childCategoryName ||
        !subCategoryName ||
        !selectCategory ||
        !primaryCategoryName
      ) {
        skipped.push({ row, reason: "Missing required fields" });
        continue;
      }

      const categoryDetails = await CategoriesSchema.findOne({
        categoryName: selectCategory,
      });

      const primaryCategory = await PrimaryCategorySchema.findOne({
        primaryCategoriesName: primaryCategoryName,
      });

      const subCategory = await subCategorySchema.findOne({
        subCategoryName,
      });

      if (!categoryDetails || !primaryCategory || !subCategory) {
        skipped.push({
          row,
          reason: "Category, SubCategory or PrimaryCategory not found",
        });
        continue;
      }

      const counter = await Counter.findOneAndUpdate(
        { name: "childcategory_id" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true },
      );

      const newChildCategory = new childCategorySchema({
        id: counter.seq,
        childCategoryName,
        description,
        active,
        sortOrder,

        subCategoryname: subCategory.subCategoryName,
        subCategoryId: subCategory._id,

        categoryName: categoryDetails.categoryName,
        categoryId: categoryDetails._id,

        primaryCategoryname: primaryCategory.primaryCategoriesName,
        primaryCategoryId: primaryCategory._id,

        createdOn: new Date(),
        branchId: 1,
        companyId: 1,
      });

      await newChildCategory.save();
      inserted.push(newChildCategory);
    }

    res.json({
      success: true,
      message: "Bulk child category upload complete",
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
  getChildCategoriesData,
  getAllChildCategories,
  createChildCategory,
  deleteChildCategory,
  updateChildCategory,
  getSearchChildCategory,
  getSinglChildCategoryDetail,
  downloadChildCategoriesTemplate,
  uploadBulkChildCategories,
};

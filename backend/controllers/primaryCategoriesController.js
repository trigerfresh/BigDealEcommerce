import PrimaryCategorySchema from "../modules/primaryCategories.js";
import Counter from "../modules/counter.js";
import path from "path";
import { basePath } from "../utils/basePath.js";

const getActivePrimaryCategoriesData = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    // 2️⃣ Count total documents
    const total = await PrimaryCategorySchema.countDocuments({ active: "1" });
    // console.log(total);
    // 3️⃣ Get paginated data
    const getData = await PrimaryCategorySchema.find({ active: "1" })
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 }) // 👈 Optional sorting (if you want)
      .exec();
    // console.log(getData);
    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit);
    // console.log(totalPages);
    // 5️⃣ Response
    res.json({
      page,
      limit,
      total,
      totalPages,
      data: getData,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server Error" });
  }
};

const getRestorePrimaryCategoriesData = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    // 2️⃣ Count total documents
    const total = await PrimaryCategorySchema.countDocuments({ active: "0" });

    // 3️⃣ Get paginated data
    const getData = await PrimaryCategorySchema.find({ active: "0" })
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 }) // 👈 Optional sorting (if you want)
      .exec();

    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit);

    // 5️⃣ Response
    res.json({
      page,
      limit,
      total,
      totalPages,
      data: getData,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server Error" });
  }
};

const getAllPrimaryCategories = async (req, res) => {
  try {
    const getAll = await PrimaryCategorySchema.find({ active: "1" });
    res.json({ success: true, getAll });
  } catch (err) {
    console.log(err);
  }
};

const getSinglPrimaryCategory = async (req, res) => {
  try {
    const id = parseInt(req.query.id);
    const getData = await PrimaryCategorySchema.findOne({ id: id });
    res.json(getData);
  } catch (err) {
    console.log(err);
  }
};

const getCreatePrimaryCategory = async (req, res) => {
  try {
    const {
      primaryCategoryName,
      showOnHomePage,
      sortOrder,
      renderingImg,
      description,
    } = req.body;
    let cleanPath;
    console.log(basePath);
    if (req.file) {
      // console.log(req.file);
      const imageFilePath = req.file ? req.file.path : "";
      // console.log(imageFilePath.split("\\frontend"));
      cleanPath = imageFilePath.split("\\frontend")[1];
    }
    // console.log(cleanPath);
    // GET next id
    const counter = await Counter.findOneAndUpdate(
      { name: "primarycategory_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );

    const newCategory = new PrimaryCategorySchema({
      id: counter.seq,
      primaryCategoriesName: primaryCategoryName,
      homePage: showOnHomePage,
      sortOrder: sortOrder,
      renderingImg: renderingImg,
      description: description,
      image: cleanPath,
    });

    await newCategory.save();

    return res.json({ success: true, message: "Category created" });
  } catch (err) {
    console.log(err);
  }
};

const deletePrimaryCategory = async (req, res) => {
  try {
    const { id } = req.body;
    const getData = await PrimaryCategorySchema.findOneAndUpdate(
      { id: id },
      { $set: { active: "0" } },
      { new: true }, // return updated document
    );
    res.json({ success: true, getData });
  } catch (err) {
    console.log(err);
  }
};

const getSearchActivePrimaryCategory = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          primaryCategoriesName: { $regex: query, $options: "i" },
          active: "1",
        },
      ];
    }
    const getData = await PrimaryCategorySchema.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
const getSearchRestorePrimaryCategory = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          primaryCategoriesName: { $regex: query, $options: "i" },
          active: "0",
        },
      ];
    }
    const getData = await PrimaryCategorySchema.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

const updatePrimaryCategory = async (req, res) => {
  try {
    const {
      id,
      primaryCategoryName,
      showOnHomePage,
      sortOrder,
      renderingImg,
      description,
      active,
    } = req.body;

    const updateData = {
      primaryCategoriesName: primaryCategoryName,
      homePage: showOnHomePage,
      sortOrder,
      renderingImg,
      active,
      description,
    };
    if (req.file) {
      const imageFilePath = req.file ? req.file.path : "";
      let cleanPath = imageFilePath?.replace(basePath, "") || "";
      updateData.image = cleanPath;
    }
    console.log(cleanPath);
    console.log(updateData.image);

    const getData = await PrimaryCategorySchema.findOneAndUpdate(
      { id: id },
      { $set: updateData },
      { new: true }, // return updated document
    );

    res.json({ success: true, updatedData: getData });
  } catch (err) {
    console.log(err);
  }
};

import ExcelJS from "exceljs";

const downloadPrimaryCategories = async (req, res) => {
  try {
    // A. Fetch data from MongoDB
    const categories = await PrimaryCategorySchema.find({}).lean();

    // B. Create a new Workbook and Worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Primary Categories Data");

    // C. Define Headers and Keys
    worksheet.columns = [
      { header: "ID", key: "id", width: 25 },
      {
        header: "Primary Category Name",
        key: "primaryCategoriesName",
        width: 35,
      },
      { header: "Image", key: "image", width: 40 },
      { header: "Sort Order", key: "sortOrder", width: 15 },
      { header: "Active", key: "active", width: 10 },
      { header: "Description", key: "description", width: 40 },
      {
        header: "Created On",
        key: "createdAt",
        width: 20,
        style: { numFmt: "yyyy-mm-dd" },
      },
    ];

    // D. Add the fetched data rows
    categories.forEach((category) => {
      worksheet.addRow(category);
    });

    // E. Set Response Headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="primary_categories_export_${Date.now()}.xlsx"`,
    );

    // F. Stream the Workbook to the Response
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error generating XLSX:", error);
    res.status(500).send("Error downloading file: " + error.message);
  }
};

const downloadPrimaryCategoriesTemplate = async (req, res) => {
  try {
    // B. Create a new Workbook and Worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Primary Categories Data");

    // C. Define Headers and Keys
    worksheet.columns = [
      {
        header: "PrimaryCategoryName",
        key: "primaryCategoriesName",
        width: 35,
      },
      { header: "RenderingImage(1/0)", key: "renderingImg", width: 20 },
      { header: "DisplayOnHomePage(1/0)", key: "homePage", width: 30 },
      { header: "SortOrder", key: "sortOrder", width: 15 },
      { header: "Active", key: "active", width: 10 },
      { header: "Description", key: "description", width: 40 },
    ];

    // E. Set Response Headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="primary_categories_export_${Date.now()}.xlsx"`,
    );

    // F. Stream the Workbook to the Response
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error generating XLSX:", error);
    res.status(500).send("Error downloading file: " + error.message);
  }
};
import fs from "fs";

const uploadBulkPrimaryCategories = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const filePath = req.file.path;
    const ext = path.extname(req.file.originalname).toLowerCase();
    const mime = req.file.mimetype;

    const workbook = new ExcelJS.Workbook();

    // ✅ Smart file detection
    const isExcel =
      ext === ".xlsx" ||
      ext === ".xls" ||
      mime ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

    const isCSV =
      ext === ".csv" || mime === "text/csv" || mime === "application/csv";

    if (isExcel) {
      await workbook.xlsx.readFile(filePath);
    } else if (isCSV) {
      await workbook.csv.readFile(filePath);
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid file type. Upload CSV or Excel",
      });
    }

    const worksheet = workbook.getWorksheet(1);
    if (!worksheet) {
      return res.status(400).json({
        success: false,
        message: "Worksheet not found",
      });
    }

    // ✅ Read headers safely
    const headers = [];
    worksheet.getRow(1).eachCell((cell) => {
      headers.push(cell.text.trim());
    });

    const inserted = [];

    for (let i = 2; i <= worksheet.rowCount; i++) {
      const row = worksheet.getRow(i);
      const rowData = {};

      headers.forEach((key, idx) => {
        rowData[key] = row.getCell(idx + 1).text.trim();
      });

      const primaryCategoryName = rowData["PrimaryCategoryName"];
      if (!primaryCategoryName) continue;

      const renderingImg = Number(rowData["RenderingImage(1/0)"]) || 0;
      const showOnHomePage = Number(rowData["DisplayOnHomePage(1/0)"]) || 0;
      const sortOrder = Number(rowData["SortOrder"]) || 0;
      const description = rowData["Description"] || "";
      const active = Number(rowData["Active"]) || 0;

      const counter = await Counter.findOneAndUpdate(
        { name: "primarycategory_id" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true },
      );

      const doc = new PrimaryCategorySchema({
        id: counter.seq,
        primaryCategoriesName: primaryCategoryName,
        homePage: showOnHomePage,
        sortOrder,
        renderingImg,
        description,
        active,
      });

      await doc.save();
      inserted.push(doc);
    }

    // 🧹 Cleanup temp file
    fs.unlinkSync(filePath);

    res.status(200).json({
      success: true,
      message: "Bulk categories created successfully",
      count: inserted.length,
    });
  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to parse file. Ensure correct CSV/Excel format",
    });
  }
};

export {
  getActivePrimaryCategoriesData,
  getRestorePrimaryCategoriesData,
  getSinglPrimaryCategory,
  getCreatePrimaryCategory,
  deletePrimaryCategory,
  getSearchActivePrimaryCategory,
  getSearchRestorePrimaryCategory,
  updatePrimaryCategory,
  downloadPrimaryCategories,
  getAllPrimaryCategories,
  downloadPrimaryCategoriesTemplate,
  uploadBulkPrimaryCategories,
};

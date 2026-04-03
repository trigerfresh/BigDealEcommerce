import productStock from "../modules/productStock.js";
import ExcelJS from "exceljs";
import Counter from "../modules/counter.js";

const getAddNewStockExcelTemplate = async (req, res) => {
  try {
    // B. Create a new Workbook and Worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Add New Stock");

    // C. Define Headers and Keys
    worksheet.columns = [
      {
        header: "productId",
        width: 20,
      },
      {
        header: "Item Name",
        width: 20,
      },
      { header: "SkuCode", width: 20 },
      { header: "Size", width: 20 },
      { header: "Stock Count", width: 20 },
      { header: "warehouse", width: 20 },
    ];

    // E. Set Response Headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="stock_export_${Date.now()}.xlsx"`,
    );

    // F. Stream the Workbook to the Response
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error generating XLSX:", error);
    res.status(500).send("Error downloading file: " + error.message);
  }
};

const getAddOldStockExcelTemplate = async (req, res) => {
  try {
    // A. Fetch data from MongoDB
    const stock = await productStock.find({}).lean();

    // B. Create a new Workbook and Worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("stock Data");

    // C. Define Headers and Keys
    worksheet.columns = [
      {
        header: "productId",
        key: "productId",
        width: 20,
      },
      {
        header: "Item Name",
        key: "itemName",
        width: 20,
      },
      { header: "SkuCode", key: "skucode", width: 20 },
      { header: "Size", key: "size", width: 20 },
      { header: "Stock Count", key: "skucode", width: 20 },
      { header: "warehouse", key: "warehousecode", width: 20 },
    ];

    // D. Add the fetched data rows
    stock.forEach((row) => {
      worksheet.addRow(row);
    });

    // E. Set Response Headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="inventory_export_${Date.now()}.xlsx"`,
    );

    // F. Stream the Workbook to the Response
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error generating XLSX:", error);
    res.status(500).send("Error downloading file: " + error.message);
  }
};

const getAllStock = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;
    const getData = await productStock.find().skip(skip).limit(limit).exec();
    const total = await productStock.countDocuments();

    if (!getData) {
      return res.status(404).json({ success: false, message: "Not Found" });
    } else {
      const totalPages = Math.ceil(total / limit);
      res.status(200).json({
        success: true,
        page,
        limit,
        total,
        totalPages,
        data: getData,
      });
    }
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: `Servfer Error : ${err}` });
  }
};

const getOutStock = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;
    const getData = await productStock
      .find({ stockCount: "Consumable" })
      .skip(skip)
      .limit(limit)
      .exec();

    const total = await productStock.countDocuments({
      stockCount: "Consumable",
    });

    if (!getData) {
      return res.status(404).json({ success: false, message: "Not Found" });
    } else {
      const totalPages = Math.ceil(total / limit);
      res.status(200).json({
        success: true,
        page,
        limit,
        total,
        totalPages,
        data: getData,
      });
    }
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: `Servfer Error : ${err}` });
  }
};

const getLowStock = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;
    const getData = await productStock
      .aggregate([
        {
          $addFields: {
            stockCountNumeric: {
              $convert: {
                input: "$stockCount",
                to: "int",
                onError: 999, // If it's a word like "Consumable", set it to 999
                onNull: 0, // If the field is missing, treat it as 0
              },
            },
          },
        },
        {
          $match: {
            stockCountNumeric: { $lt: 5 },
          },
        },
      ])
      .skip(skip)
      .limit(limit)
      .exec();
    const total = getData.length;

    if (!getData) {
      return res.status(404).json({ success: false, message: "Not Found" });
    } else {
      const totalPages = Math.ceil(total / limit);
      res.status(200).json({
        success: true,
        page,
        limit,
        total,
        totalPages,
        data: getData,
      });
    }
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: `Servfer Error : ${err}` });
  }
};

const updateStockData = async (req, res) => {
  try {
    const stockId = req.query.stockId;
    const qty = req.query.qty;
    if (!stockId || !qty) {
      return res
        .status(404)
        .json({ success: false, message: "Stock Id Not Defined" });
    }
    const update = await productStock.findOneAndUpdate(
      { id: stockId },
      { $set: { stockCount: qty } },
      { new: true },
    );
    if (!update) {
      return res.status(404).json({ success: false, message: "Not Found" });
    } else {
      return res
        .status(200)
        .json({ success: true, message: "Updated Successfully" });
    }
  } catch (err) {
    console.log(err);
  }
};

const deleteStockItem = async (req, res) => {
  try {
    const stockId = req.query.stockId;
    if (!stockId) {
      return res
        .status(404)
        .json({ success: false, message: "Stock Id Not Defined" });
    }
    const deleteItem = await productStock.findOneAndUpdate(
      { id: stockId },
      { $set: { active: 0 } },
      { new: true },
    );
    if (!deleteItem) {
      return res.status(404).json({ success: false, message: "Not Found" });
    } else {
      return res
        .status(200)
        .json({ success: true, message: "Delete Successfully" });
    }
  } catch (err) {
    console.log(err);
  }
};
const restoreStockItem = async (req, res) => {
  try {
    const stockId = req.query.stockId;
    console.log(stockId);
    if (!stockId) {
      return res
        .status(404)
        .json({ success: false, message: "Stock Id Not Defined" });
    }
    const deleteItem = await productStock.findOneAndUpdate(
      { id: stockId },
      { $set: { active: 1 } },
      { new: true },
    );
    if (!deleteItem) {
      return res.status(404).json({ success: false, message: "Not Found" });
    } else {
      return res
        .status(200)
        .json({ success: true, message: "Restore Successfully" });
    }
  } catch (err) {
    console.log(err);
  }
};

const searchStock = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          itemName: { $regex: query, $options: "i" },
        },
      ];
    }
    const getData = await productStock.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

import path from "path";
import fs from "fs";

const uploadBulkStock = async (req, res) => {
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

    console.log("File:", req.file.originalname);
    console.log("Extension:", ext);
    console.log("Mime:", mime);

    const workbook = new ExcelJS.Workbook();

    // ✅ STRONG FILE VALIDATION
    const isExcel =
      ext === ".xlsx" ||
      ext === ".xls" ||
      mime ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

    const isCSV =
      ext === ".csv" || mime === "text/csv" || mime === "application/csv";

    if (isExcel) {
      console.log("Reading as Excel file...");
      await workbook.xlsx.readFile(filePath);
    } else if (isCSV) {
      console.log("Reading as CSV file...");
      await workbook.csv.readFile(filePath);
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid file format. Upload only CSV or Excel (.xlsx)",
      });
    }

    const worksheet = workbook.getWorksheet(1);
    if (!worksheet) {
      return res.status(400).json({
        success: false,
        message: "Worksheet not found",
      });
    }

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

      const productId = rowData["productId"];
      const itemName = rowData["Item Name"];
      const skuCode = rowData["SkuCode"];
      const size = rowData["Size"];
      const warehouse = rowData["warehouse"];
      const stockCount = Number(rowData["Stock Count"]) || 0;

      if (!productId || !itemName) continue;

      const counter = await Counter.findOneAndUpdate(
        { name: "inventory_id" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true },
      );

      const doc = new productStock({
        id: counter.seq,
        productId: productId,
        itemName: itemName,
        skucode: skuCode,
        size,
        stockCount: stockCount,
        warehousecode: warehouse,
        active: 1,
      });

      await doc.save();
      inserted.push(doc);
    }

    // 🧹 Cleanup
    fs.unlinkSync(filePath);

    res.status(200).json({
      success: true,
      message: "Stock uploaded successfully",
      inserted: inserted.length,
    });
  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({
      success: false,
      message: "File parsing failed. Do not rename .xlsx to .csv",
    });
  }
};

export {
  getAllStock,
  getLowStock,
  getOutStock,
  updateStockData,
  deleteStockItem,
  restoreStockItem,
  searchStock,
  getAddNewStockExcelTemplate,
  getAddOldStockExcelTemplate,
  uploadBulkStock,
};

import db from "../config/database.js";
import sql from "mssql";
import ExcelJS from "exceljs";
import fs from "fs";
import path from "path";

//  GET ACTIVE (PAGINATION)
const getActivePrimaryCategoriesData = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;

    const totalResult = await db.executeQuery(
      "SELECT COUNT(*) as total FROM primary_categories WHERE active='0'",
    );

    const total = totalResult[0].total;

    const data = await db.executeQuery(
      `SELECT *
       FROM primary_categories
       WHERE active='1'
       ORDER BY sort_order
       OFFSET ${offset} ROWS FETCH NEXT ${limit} ROWS ONLY`,
    );

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

//  GET INACTIVE (RESTORE)
const getRestorePrimaryCategoriesData = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;

    const totalResult = await db.executeQuery(
      "SELECT COUNT(*) as total FROM primary_categories WHERE active='0'",
    );

    const total = totalResult[0].total;

    const data = await db.executeQuery(
      `SELECT *
       FROM primary_categories
       WHERE active='0'
       ORDER BY sort_order
       OFFSET ${offset} ROWS FETCH NEXT ${limit} ROWS ONLY`,
    );

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

//  GET ALL
const getAllPrimaryCategories = async (req, res) => {
  try {
    const data = await db.executeQuery(
      "SELECT * FROM primary_categories WHERE active='1'",
    );

    res.json({ success: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

//  GET SINGLE
const getSinglPrimaryCategory = async (req, res) => {
  try {
    const id = parseInt(req.query.id);

    const data = await db.executeQuery(
      "SELECT * FROM primary_categories WHERE id=@id",
      [{ name: "id", type: sql.Int, value: id }],
    );

    res.json(data[0] || {});
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

//  CREATE
const getCreatePrimaryCategory = async (req, res) => {
  try {
    const {
      primaryCategoryName,
      sortOrder = 0,
      renderingImg = "",
      description = "",
      homePage = "0",
    } = req.body;

    await db.executeNonQuery(
      `INSERT INTO primary_categories
       (primary_categories_name, description, rendering_img, image, sort_order, active, created_on, home_page)
       VALUES
       (@name, @description, @renderingImg, '', @sortOrder, '1', GETDATE(), @homePage)`,
      [
        { name: "name", type: sql.NVarChar, value: primaryCategoryName },
        { name: "description", type: sql.NVarChar, value: description },
        { name: "renderingImg", type: sql.NVarChar, value: renderingImg },
        { name: "sortOrder", type: sql.Int, value: sortOrder },
        { name: "homePage", type: sql.NVarChar, value: homePage },
      ],
    );

    res.json({ success: true, message: "Category created" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

//  DELETE (SOFT DELETE)
const deletePrimaryCategory = async (req, res) => {
  try {
    const { id } = req.body;

    await db.executeNonQuery(
      "UPDATE primary_categories SET active='0' WHERE id=@id",
      [{ name: "id", type: sql.Int, value: id }],
    );

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

//  SEARCH ACTIVE
const getSearchActivePrimaryCategory = async (req, res) => {
  try {
    const { query } = req.query;

    const data = await db.executeQuery(
      `SELECT TOP 50 *
       FROM primary_categories
       WHERE primary_categories_name LIKE @query
       AND active='1'`,
      [{ name: "query", type: sql.NVarChar, value: `%${query}%` }],
    );

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

//  SEARCH INACTIVE
const getSearchRestorePrimaryCategory = async (req, res) => {
  try {
    const { query } = req.query;

    const data = await db.executeQuery(
      `SELECT TOP 50 *
       FROM primary_categories
       WHERE primary_categories_name LIKE @query
       AND active='0'`,
      [{ name: "query", type: sql.NVarChar, value: `%${query}%` }],
    );

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

//  UPDATE
const updatePrimaryCategory = async (req, res) => {
  try {
    const {
      id,
      primaryCategoryName,
      sortOrder,
      renderingImg,
      description,
      active,
      homePage,
    } = req.body;

    await db.executeNonQuery(
      `UPDATE primary_categories
       SET
       primary_categories_name=@name,
       description=@description,
       rendering_img=@renderingImg,
       sort_order=@sortOrder,
       active=@active,
       home_page=@homePage,
       modified_on=GETDATE()
       WHERE id=@id`,
      [
        { name: "id", type: sql.Int, value: id },
        { name: "name", type: sql.NVarChar, value: primaryCategoryName },
        { name: "description", type: sql.NVarChar, value: description },
        { name: "renderingImg", type: sql.NVarChar, value: renderingImg },
        { name: "sortOrder", type: sql.Int, value: sortOrder },
        { name: "active", type: sql.NVarChar, value: active },
        { name: "homePage", type: sql.NVarChar, value: homePage },
      ],
    );

    res.json({ success: true, message: "Category updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

//  DOWNLOAD EXCEL
const downloadPrimaryCategories = async (req, res) => {
  try {
    const categories = await db.executeQuery(
      "SELECT * FROM primary_categories",
    );

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Primary Categories");

    worksheet.columns = [
      { header: "ID", key: "id", width: 10 },
      { header: "Name", key: "primary_categories_name", width: 30 },
      { header: "Sort Order", key: "sort_order", width: 15 },
      { header: "Active", key: "active", width: 10 },
      { header: "Description", key: "description", width: 40 },
    ];

    categories.forEach((item) => worksheet.addRow(item));

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=primary_categories_${Date.now()}.xlsx`,
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error(error);
    res.status(500).send("Download error");
  }
};

//  TEMPLATE DOWNLOAD
const downloadPrimaryCategoriesTemplate = async (req, res) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Template");

  worksheet.columns = [
    { header: "PrimaryCategoryName", key: "name", width: 30 },
    { header: "SortOrder", key: "sort", width: 10 },
    { header: "Active", key: "active", width: 10 },
    { header: "Description", key: "desc", width: 40 },
  ];

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  );
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=template_${Date.now()}.xlsx`,
  );

  await workbook.xlsx.write(res);
  res.end();
};

//  BULK UPLOAD (FIXED)
const uploadBulkPrimaryCategories = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const filePath = req.file.path;
    const ext = path.extname(req.file.originalname).toLowerCase();

    const workbook = new ExcelJS.Workbook();

    if (ext === ".xlsx") {
      await workbook.xlsx.readFile(filePath);
    } else {
      await workbook.csv.readFile(filePath);
    }

    const worksheet = workbook.getWorksheet(1);
    let count = 0;

    for (let i = 2; i <= worksheet.rowCount; i++) {
      const row = worksheet.getRow(i);

      const name = row.getCell(1).text;
      if (!name) continue;

      await db.executeNonQuery(
        `INSERT INTO primary_categories
         (primary_categories_name, sort_order, active, description, created_on)
         VALUES (@name, @sort, @active, @desc, GETDATE())`,
        [
          { name: "name", type: sql.NVarChar, value: name },
          { name: "sort", type: sql.Int, value: row.getCell(2).value || 0 },
          {
            name: "active",
            type: sql.NVarChar,
            value: row.getCell(3).value || "1",
          },
          {
            name: "desc",
            type: sql.NVarChar,
            value: row.getCell(4).value || "",
          },
        ],
      );

      count++;
    }

    fs.unlinkSync(filePath);

    res.json({ success: true, inserted: count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Upload failed" });
  }
};

//  EXPORTS
export {
  getActivePrimaryCategoriesData,
  getRestorePrimaryCategoriesData,
  getAllPrimaryCategories,
  getSinglPrimaryCategory,
  getCreatePrimaryCategory,
  deletePrimaryCategory,
  getSearchActivePrimaryCategory,
  getSearchRestorePrimaryCategory,
  updatePrimaryCategory,
  downloadPrimaryCategories,
  downloadPrimaryCategoriesTemplate,
  uploadBulkPrimaryCategories,
};

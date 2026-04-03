import ExcelJS from "exceljs";
import { basePath } from "../utils/basePath.js";
import db from "../config/database.js";
import sql from "mssql";

// ✅ 1. GET ACTIVE SUBCATEGORIES
const getActiveSubCategoriesData = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;

    const countResult = await db.executeQuery(`
      SELECT COUNT(*) as total
      FROM subcategories
      WHERE active = '1'
    `);

    const data = await db.executeQuery(
      `
      SELECT 
        sc.*,
        c.name AS CategoryName,
        pc.name AS primaryCategoryName
      FROM subcategories sc
      LEFT JOIN categories c ON sc.categoryId = c.id
      LEFT JOIN primary_categories pc ON sc.primaryId = pc.id
      WHERE sc.active = '1'
      ORDER BY sc.sort_order ASC
      OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
      `,
      [
        { name: "offset", type: sql.Int, value: offset },
        { name: "limit", type: sql.Int, value: limit },
      ],
    );

    res.json({
      page,
      limit,
      total: countResult[0].total,
      totalPages: Math.ceil(countResult[0].total / limit),
      data,
    });
  } catch (err) {
    console.log(err);
  }
};

// ✅ 2. CREATE SUBCATEGORY
const createSubCategory = async (req, res) => {
  try {
    const {
      subCategoryName,
      sortOrder,
      selectCategory,
      selectPrimaryCategory,
      description,
    } = req.body;

    const image = req.file ? req.file.path.replace(basePath, "") : null;

    const category = await db.executeQuery(
      `SELECT id FROM categories WHERE name = @name`,
      [{ name: "name", type: sql.VarChar, value: selectCategory }],
    );

    const primary = await db.executeQuery(
      `SELECT id FROM primary_categories WHERE name = @name`,
      [{ name: "name", type: sql.VarChar, value: selectPrimaryCategory }],
    );

    if (!category.length || !primary.length) {
      return res.json({ success: false, message: "Invalid category" });
    }

    await db.executeQuery(
      `
      INSERT INTO subcategories (
        category,
        categoryId,
        primaryId,
        subcategory_name,
        sort_order,
        active,
        created_on,
        image,
        description
      )
      VALUES (
        @category,
        @categoryId,
        @primaryId,
        @name,
        @sort,
        '1',
        GETDATE(),
        @image,
        @desc
      )
      `,
      [
        { name: "category", type: sql.VarChar, value: selectCategory },
        { name: "categoryId", type: sql.Int, value: category[0].id },
        { name: "primaryId", type: sql.Int, value: primary[0].id },
        { name: "name", type: sql.VarChar, value: subCategoryName },
        { name: "sort", type: sql.Int, value: sortOrder || 0 },
        { name: "image", type: sql.VarChar, value: image || "" },
        { name: "desc", type: sql.VarChar, value: description || "" },
      ],
    );

    res.json({ success: true });
  } catch (err) {
    console.log(err);
  }
};

// ✅ 3. SEARCH (FIXED MSSQL)
const getSearchSubCategory = async (req, res) => {
  try {
    const { query, page = 1, limit = 20 } = req.query;

    const offset = (page - 1) * limit;

    const countResult = await db.executeQuery(
      `
      SELECT COUNT(*) as total
      FROM subcategories
      WHERE subcategory_name LIKE @search
      AND active = '1'
      `,
      [{ name: "search", type: sql.VarChar, value: `%${query}%` }],
    );

    const data = await db.executeQuery(
      `
      SELECT *
      FROM subcategories
      WHERE subcategory_name LIKE @search
      AND active = '1'
      ORDER BY sort_order ASC
      OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
      `,
      [
        { name: "search", type: sql.VarChar, value: `%${query}%` },
        { name: "offset", type: sql.Int, value: offset },
        { name: "limit", type: sql.Int, value: limit },
      ],
    );

    res.json({
      page,
      limit,
      total: countResult[0].total,
      totalPages: Math.ceil(countResult[0].total / limit),
      data,
    });
  } catch (err) {
    console.log(err);
  }
};

// ✅ 4. GET BY CATEGORY (FIXED)
const getSubCategories = async (req, res) => {
  try {
    const { categoryName } = req.query;

    const data = await db.executeQuery(
      `
      SELECT *
      FROM subcategories
      WHERE category = @category
      AND active = '1'
      ORDER BY sort_order ASC
      `,
      [{ name: "category", type: sql.VarChar, value: categoryName }],
    );

    res.json({ success: true, data });
  } catch (err) {
    console.log(err);
  }
};

// ✅ 5. BULK UPLOAD (FIXED MSSQL)
const uploadBulkSubCategories = async (req, res) => {
  try {
    const workbook = new ExcelJS.Workbook();
    await workbook.csv.readFile(req.file.path);

    const worksheet = workbook.worksheets[0];

    for (let i = 2; i <= worksheet.rowCount; i++) {
      const row = worksheet.getRow(i);

      const subCategoryName = row.getCell(1).value;
      const categoryName = row.getCell(2).value;
      const primaryName = row.getCell(3).value;

      const category = await db.executeQuery(
        `SELECT id FROM categories WHERE name = @name`,
        [{ name: "name", type: sql.VarChar, value: categoryName }],
      );

      const primary = await db.executeQuery(
        `SELECT id FROM primary_categories WHERE name = @name`,
        [{ name: "name", type: sql.VarChar, value: primaryName }],
      );

      if (!category.length || !primary.length) continue;

      await db.executeQuery(
        `
        INSERT INTO subcategories 
        (category, categoryId, primaryId, subcategory_name, sort_order, active, created_on)
        VALUES (@category, @categoryId, @primaryId, @name, @sort, '1', GETDATE())
        `,
        [
          { name: "category", type: sql.VarChar, value: categoryName },
          { name: "categoryId", type: sql.Int, value: category[0].id },
          { name: "primaryId", type: sql.Int, value: primary[0].id },
          { name: "name", type: sql.VarChar, value: subCategoryName },
          { name: "sort", type: sql.Int, value: 0 },
        ],
      );
    }

    res.json({ success: true });
  } catch (err) {
    console.log(err);
  }
};

export {
  getActiveSubCategoriesData,
  createSubCategory,
  getSearchSubCategory,
  getSubCategories,
  uploadBulkSubCategories,
};

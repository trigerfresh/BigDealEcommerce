import ExcelJS from "exceljs";
import { basePath } from "../utils/basePath.js";
import db from "../config/database.js";
import sql from "mssql";

//  ✅ 1. GET ACTIVE SUBCATEGORIES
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
  c.category_name AS CategoryName
FROM subcategories sc
LEFT JOIN categories c 
  ON sc.category = c.category_name   -- ✅ string match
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

//  ✅ 2. RESTORE DATA
const getRestoreSubCategoriesData = async (req, res) => {
  try {
    const page = 1;
    const limit = 20;
    const offset = (page - 1) * limit;

    const countResult = await db.executeQuery(`
      SELECT COUNT(*) as total
      FROM subcategories
      WHERE active = '0'
    `);

    const data = await db.executeQuery(
      `
      SELECT *
      FROM subcategories
      WHERE active = '0'
      ORDER BY sort_order ASC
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

// ✅ 3. CREATE SUBCATEGORY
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
      `SELECT id FROM categories WHERE category_name = @name`,
      [{ name: "name", type: sql.VarChar, value: selectCategory }],
    );

    const primary = await db.executeQuery(
      `SELECT id FROM primary_categories WHERE primary_category_name = @name`,
      [{ name: "name", type: sql.VarChar, value: selectPrimaryCategory }],
    );

    if (!category.length || !primary.length) {
      return res.json({ success: false });
    }

    await db.executeQuery(
      `
      INSERT INTO subcategories (
        category,
        category_id,
        primary_category_id,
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

// ✅ 4. GET SINGLE
const getSinglSubCategoryDetail = async (req, res) => {
  const data = await db.executeQuery(
    `SELECT * FROM subcategories WHERE id = @id`,
    [{ name: "id", type: sql.Int, value: req.query.id }],
  );

  res.json(data[0]);
};
// ✅ 5. UPDATE
const updateSubCategory = async (req, res) => {
  try {
    const { id, subCategoryName, sortOrder, description } = req.body;

    await db.executeQuery(
      `
      UPDATE subcategories
      SET subcategory_name = @name,
          sort_order = @sort,
          description = @desc
      WHERE id = @id
      `,
      [
        { name: "name", type: sql.VarChar, value: subCategoryName },
        { name: "sort", type: sql.Int, value: sortOrder },
        { name: "desc", type: sql.VarChar, value: description },
        { name: "id", type: sql.Int, value: id },
      ],
    );

    res.json({ success: true });
  } catch (err) {
    console.log(err);
  }
};

// ✅ 6. DELETE (SOFT)
const deleteSubCategory = async (req, res) => {
  await db.executeQuery(
    `UPDATE subcategories SET active = '0' WHERE id = @id`,
    [{ name: "id", type: sql.Int, value: req.body.id }],
  );

  res.json({ success: true });
};

// ✅ 7. SEARCH
const getSearchSubCategory = async (req, res) => {
  try {
    const { query, page = 1, limit = 20 } = req.query;

    if (!query) {
      return res.status(400).json({ message: "Search query required" });
    }

    const offset = (page - 1) * limit;

    const [[{ total }]] = await db.query(
      `
      SELECT COUNT(*) as total
      FROM subcategories
      WHERE subcategory_name LIKE ?
      AND active = '1'
    `,
      [`%${query}%`],
    );

    const [data] = await db.query(
      `
      SELECT *
      FROM subcategories
      WHERE subcategory_name LIKE ?
      AND active = '1'
      ORDER BY sort_order ASC
      LIMIT ? OFFSET ?
    `,
      [`%${query}%`, Number(limit), Number(offset)],
    );

    res.json({
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / limit),
      data,
    });
  } catch (err) {
    console.log(err);
  }
};

// ✅ 8. GET BY CATEGORY
const getSubCategories = async (req, res) => {
  try {
    const { categoryName } = req.query;

    const [data] = await db.query(
      `
      SELECT *
      FROM subcategories
      WHERE category = ?
      AND active = '1'
      ORDER BY sort_order ASC
    `,
      [categoryName],
    );

    res.json({ success: true, data });
  } catch (err) {
    console.log(err);
  }
};

// ✅ 9. DOWNLOAD TEMPLATE
const downloadSubCategoriesTemplate = async (req, res) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("SubCategories");

  worksheet.columns = [
    { header: "subCategoryName", key: "subCategoryName", width: 30 },
    { header: "CategoryName", key: "categoryName", width: 30 },
    { header: "primaryCategoryname", key: "primaryCategoryname", width: 30 },
    { header: "SortOrder", key: "sortOrder", width: 15 },
    { header: "Description", key: "description", width: 40 },
    { header: "Active", key: "active", width: 10 },
  ];

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  );
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=subcategories.xlsx`,
  );

  await workbook.xlsx.write(res);
  res.end();
};

// ✅ 10. BULK UPLOAD (OPTIMIZED)
const uploadBulkSubCategories = async (req, res) => {
  try {
    const workbook = new ExcelJS.Workbook();
    await workbook.csv.readFile(req.file.path);

    const worksheet = workbook.worksheets[0];
    const rows = [];

    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;

      const obj = {};
      worksheet.getRow(1).eachCell((cell, colNumber) => {
        obj[cell.value] = row.getCell(colNumber).value;
      });

      rows.push(obj);
    });

    const values = [];

    for (const row of rows) {
      const subCategoryName = row.subCategoryName;
      const categoryName = row.CategoryName;
      const primaryName = row.primaryCategoryname;

      const [[category]] = await db.query(
        `SELECT id FROM categories WHERE category_name = ?`,
        [categoryName],
      );

      const [[primary]] = await db.query(
        `SELECT id FROM primary_categories WHERE primary_category_name = ?`,
        [primaryName],
      );

      if (!category || !primary) continue;

      values.push([
        categoryName,
        category.id,
        primary.id,
        subCategoryName,
        row.SortOrder || 0,
        row.Active || "1",
        new Date(),
      ]);
    }

    if (values.length > 0) {
      await db.query(
        `
        INSERT INTO subcategories 
        (category, category_id, primary_category_id, subcategory_name, sort_order, active, created_on)
        VALUES ?
      `,
        [values],
      );
    }

    res.json({ success: true, count: values.length });
  } catch (err) {
    console.log(err);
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

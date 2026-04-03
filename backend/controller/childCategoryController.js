// import ChildCategory from "../models/childCategories";
import db from "../config/database.js";
import sql from "mssql";
import ExcelJS from "exceljs";

// GET (Pagination + JOIN)
const getChildCategoriesData = async (req, res) => {
  try {
    const page = +req.query.page || 1;
    const limit = +req.query.limit || 20;
    const offset = (page - 1) * limit;
    const subCategoryId = req.query.subCategoryId;

    let whereClause = "WHERE 1=1";
    let params = [
      { name: "offset", type: sql.Int, value: offset },
      { name: "limit", type: sql.Int, value: limit },
    ];

    // ✅ Correct column name
    if (subCategoryId) {
      whereClause += " AND cc.subcategory = @subCategoryId";
      params.push({
        name: "subCategoryId",
        type: sql.Int,
        value: subCategoryId,
      });
    }

    // ✅ Correct table name
    const totalRes = await db.executeQuery(
      `SELECT COUNT(*) as total FROM child_categories cc ${whereClause}`,
      params,
    );

    const total = totalRes[0].total;

    const query = `
      SELECT 
        cc.id,
        cc.child_category AS childCategoryName,
        cc.subcategory AS subCategoryId,
        cc.category AS categoryId,
        cc.sort_order AS sortOrder,
        cc.image
      FROM child_categories cc
      ${whereClause}
      ORDER BY cc.sort_order
      OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
    `;

    const data = await db.executeQuery(query, params);

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching child categories" });
  }
};

//  CREATE
const createChildCategory = async (req, res) => {
  try {
    const body = req.body;

    const sub = await db.executeQuery(
      `SELECT * FROM subcategories WHERE subCategoryName=@name`,
      [{ name: "name", type: sql.NVarChar, value: body.subCategoryName }],
    );

    const primary = await db.executeQuery(
      `SELECT * FROM primaryCategories WHERE primaryCategoriesName=@name`,
      [{ name: "name", type: sql.NVarChar, value: body.primaryCategoryName }],
    );

    const category = await db.executeQuery(
      `SELECT * FROM categories WHERE categoryName=@name`,
      [{ name: "name", type: sql.NVarChar, value: body.selectCategory }],
    );

    if (!sub[0] || !primary[0] || !category[0]) {
      return res.status(400).json({ message: "Invalid category data" });
    }

    const image = req.file ? req.file.path.replace(/cms[\\/]/g, "") : "";

    const data = await ChildCategory.create({
      childCategoryName: body.childCategoryName,
      description: body.description,
      image,
      active: body.active,
      sow: body.showOnWebsite,
      renderingImg: body.renderImage,
      sortOrder: body.sortOrder,
      homePage: body.homePage,
      subCategoryname: sub[0].subCategoryName,
      subCategoryId: sub[0].id,
      categoryName: category[0].categoryName,
      categoryId: category[0].id,
      primaryCategoryname: primary[0].primaryCategoriesName,
      primaryCategoryId: primary[0].id,
    });

    res.json({ success: true, data });
  } catch (err) {
    console.error(err);
  }
};

//  UPDATE
const updateChildCategory = async (req, res) => {
  try {
    const { id } = req.body;

    const updated = await ChildCategory.update(id, req.body);

    res.json({ success: true, updated });
  } catch (err) {
    console.error(err);
  }
};

//  DELETE
const deleteChildCategory = async (req, res) => {
  try {
    await ChildCategory.delete(req.body.id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
  }
};

//  GET SINGLE
const getSinglChildCategoryDetail = async (req, res) => {
  try {
    const id = +req.query.id;

    const query = `
      SELECT cc.*, sc.subCategoryName, pc.primaryCategoriesName
      FROM childCategories cc
      LEFT JOIN subcategories sc ON cc.subCategoryId = sc.id
      LEFT JOIN primaryCategories pc ON cc.primaryCategoryId = pc.id
      WHERE cc.id=@id
    `;

    const result = await db.executeQuery(query, [
      { name: "id", type: sql.Int, value: id },
    ]);

    res.json(result[0]);
  } catch (err) {
    console.error(err);
  }
};

//  SEARCH
const getSearchChildCategory = async (req, res) => {
  try {
    const { query = "" } = req.query;

    const result = await db.executeQuery(`
      SELECT * FROM childCategories
      WHERE childCategoryName LIKE '%${query}%'
    `);

    res.json(result);
  } catch (err) {
    console.error(err);
  }
};

//  GET BY SUBCATEGORY
const getAllChildCategories = async (req, res) => {
  try {
    const name = req.query.subCategoryName;

    const result = await db.executeQuery(`
      SELECT cc.*
      FROM childCategories cc
      JOIN subcategories sc ON cc.subCategoryId = sc.id
      WHERE sc.subCategoryName='${name}'
    `);

    res.json(result);
  } catch (err) {
    console.error(err);
  }
};

//  DOWNLOAD TEMPLATE
const downloadChildCategoriesTemplate = async (req, res) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Child Categories");

  sheet.columns = [
    { header: "childCategoryName", key: "childCategoryName" },
    { header: "subCategoryName", key: "subCategoryName" },
    { header: "CategoryName", key: "categoryName" },
    { header: "primaryCategoryname", key: "primaryCategoryname" },
    { header: "SortOrder", key: "sortOrder" },
    { header: "Description", key: "description" },
    { header: "Active", key: "active" },
  ];

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  );
  res.setHeader("Content-Disposition", `attachment; filename=child.xlsx`);

  await workbook.xlsx.write(res);
  res.end();
};

//  BULK UPLOAD (CSV)
const uploadBulkChildCategories = async (req, res) => {
  try {
    const workbook = new ExcelJS.Workbook();
    await workbook.csv.readFile(req.file.path);

    const sheet = workbook.worksheets[0];

    let inserted = 0;

    for (let i = 2; i <= sheet.rowCount; i++) {
      const row = sheet.getRow(i);

      await ChildCategory.create({
        childCategoryName: row.getCell(1).value,
        description: row.getCell(6).value,
        active: row.getCell(7).value,
        sortOrder: row.getCell(5).value,
      });

      inserted++;
    }

    res.json({ success: true, inserted });
  } catch (err) {
    console.error(err);
  }
};

export {
  getChildCategoriesData,
  createChildCategory,
  updateChildCategory,
  deleteChildCategory,
  getSinglChildCategoryDetail,
  getSearchChildCategory,
  getAllChildCategories,
  downloadChildCategoriesTemplate,
  uploadBulkChildCategories,
};

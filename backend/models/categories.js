const db = require("../config/database");
const sql = require("mssql");

class Category {
  constructor() {
    this.tableName = "dbo.categories";
  }

  /* ============================================================
     GET ALL CATEGORIES (Pagination + Search)
  ============================================================ */
  async getAllCategories(page = 1, limit = 10, search = "") {
    try {
      const offset = (page - 1) * limit;
      let whereClause = "WHERE 1=1";

      const params = [];

      if (search) {
        whereClause += ` AND (category_name LIKE @search OR primary_category_name LIKE @search)`;
        params.push({
          name: "search",
          type: sql.VarChar,
          value: `%${search}%`,
        });
      }

      const query = `
        SELECT *
        FROM ${this.tableName}
        ${whereClause}
        ORDER BY id DESC
        OFFSET @offset ROWS
        FETCH NEXT @limit ROWS ONLY
      `;

      params.push(
        { name: "offset", type: sql.Int, value: offset },
        { name: "limit", type: sql.Int, value: limit },
      );

      const data = await db.executeQuery(query, params);

      // Count
      const countQuery = `
        SELECT COUNT(*) as total
        FROM ${this.tableName}
        ${whereClause}
      `;

      const countParams = params.filter(
        (p) => p.name !== "offset" && p.name !== "limit",
      );

      const countResult = await db.executeQuery(countQuery, countParams);

      return {
        data,
        total: countResult[0].total,
        page,
        limit,
        totalPages: Math.ceil(countResult[0].total / limit),
      };
    } catch (error) {
      throw error;
    }
  }

  /* ============================================================
     GET CATEGORY BY ID
  ============================================================ */
  async getCategoryById(id) {
    try {
      const query = `
        SELECT *
        FROM ${this.tableName}
        WHERE id = @id
      `;

      const params = [{ name: "id", type: sql.Int, value: id }];

      const result = await db.executeQuery(query, params);
      return result[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /* ============================================================
     CREATE CATEGORY
  ============================================================ */
  async createCategory(data) {
    try {
      const query = `
        INSERT INTO ${this.tableName} (
          image, active, category_name, size_chart, sort_order,
          login_req, created_on, created_by,
          product_weight, primary_category_name, primary_category_id
        )
        VALUES (
          @image, @active, @category_name, @size_chart, @sort_order,
          @login_req, GETDATE(), @created_by,
          @product_weight, @primary_category_name, @primary_category_id
        );
        SELECT SCOPE_IDENTITY() as id;
      `;

      const params = [
        { name: "image", type: sql.VarChar(255), value: data.image || "" },
        { name: "active", type: sql.VarChar(10), value: data.active || "1" },
        {
          name: "category_name",
          type: sql.VarChar(255),
          value: data.categoryName || "",
        },
        {
          name: "size_chart",
          type: sql.VarChar(255),
          value: data.sizeChart || "",
        },
        {
          name: "sort_order",
          type: sql.Int,
          value: data.sortOrder || 0,
        },
        {
          name: "login_req",
          type: sql.VarChar(10),
          value: data.loginReq || "0",
        },
        {
          name: "created_by",
          type: sql.VarChar(50),
          value: data.createdBy || "1",
        },
        {
          name: "product_weight",
          type: sql.VarChar(50),
          value: data.productWeight || "",
        },
        {
          name: "primary_category_name",
          type: sql.VarChar(255),
          value: data.primaryCategoryname || "",
        },
        {
          name: "primary_category_id",
          type: sql.Int,
          value: data.primaryCategoryId,
        },
      ];

      const result = await db.executeQuery(query, params);

      return { id: result[0].id, ...data };
    } catch (error) {
      throw error;
    }
  }

  /* ============================================================
     UPDATE CATEGORY
  ============================================================ */
  async updateCategory(id, data) {
    try {
      let setClause = "";
      const params = [];
      let index = 1;

      Object.keys(data).forEach((key) => {
        if (data[key] !== undefined) {
          if (setClause) setClause += ", ";
          setClause += `${this.mapField(key)} = @param${index}`;

          params.push({
            name: `param${index}`,
            type: this.getSqlType(key),
            value: data[key],
          });

          index++;
        }
      });

      if (!setClause) throw new Error("No fields to update");

      setClause += ", modified_on = GETDATE()";

      params.push({ name: "id", type: sql.Int, value: id });

      const query = `
        UPDATE ${this.tableName}
        SET ${setClause}
        WHERE id = @id
      `;

      await db.executeQuery(query, params);

      return this.getCategoryById(id);
    } catch (error) {
      throw error;
    }
  }

  /* ============================================================
     DELETE CATEGORY
  ============================================================ */
  async deleteCategory(id) {
    try {
      const query = `
        DELETE FROM ${this.tableName}
        WHERE id = @id
      `;

      const params = [{ name: "id", type: sql.Int, value: id }];

      await db.executeQuery(query, params);

      return true;
    } catch (error) {
      throw error;
    }
  }

  /* ============================================================
     FIELD MAPPING (JS → SQL)
  ============================================================ */
  mapField(field) {
    const map = {
      categoryName: "category_name",
      sizeChart: "size_chart",
      sortOrder: "sort_order",
      loginReq: "login_req",
      productWeight: "product_weight",
      primaryCategoryname: "primary_category_name",
      primaryCategoryId: "primary_category_id",
    };

    return map[field] || field;
  }

  /* ============================================================
     SQL TYPES
  ============================================================ */
  getSqlType(field) {
    const types = {
      image: sql.VarChar(255),
      active: sql.VarChar(10),
      categoryName: sql.VarChar(255),
      sizeChart: sql.VarChar(255),
      sortOrder: sql.Int,
      loginReq: sql.VarChar(10),
      productWeight: sql.VarChar(50),
      primaryCategoryname: sql.VarChar(255),
      primaryCategoryId: sql.Int,
    };

    return types[field] || sql.VarChar(255);
  }
}

module.exports = new Category();

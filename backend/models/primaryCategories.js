const db = require("../config/database");
const sql = require("mssql");

class PrimaryCategory {
  constructor() {
    this.tableName = "dbo.primary_categories";
  }

  // ✅ Get all categories (with pagination + filter)
  async getAll(page = 1, limit = 10, filters = {}) {
    try {
      const offset = (page - 1) * limit;
      let whereClause = "WHERE 1=1";

      if (filters.active !== undefined) {
        whereClause += " AND active = @active";
      }

      if (filters.search) {
        whereClause += ` AND primary_category_name LIKE @search`;
      }

      const query = `
        SELECT *
        FROM ${this.tableName}
        ${whereClause}
        ORDER BY sort_order ASC
        OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
      `;

      const params = [
        { name: "offset", type: sql.Int, value: offset },
        { name: "limit", type: sql.Int, value: limit },
      ];

      if (filters.active !== undefined) {
        params.push({
          name: "active",
          type: sql.VarChar(10),
          value: filters.active,
        });
      }

      if (filters.search) {
        params.push({
          name: "search",
          type: sql.VarChar(100),
          value: `%${filters.search}%`,
        });
      }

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

  // ✅ Get single category
  async getById(id) {
    try {
      const query = `
        SELECT * FROM ${this.tableName}
        WHERE id = @id
      `;

      const params = [{ name: "id", type: sql.Int, value: id }];

      const result = await db.executeQuery(query, params);
      return result[0] || null;
    } catch (error) {
      throw error;
    }
  }

  // ✅ Create category
  async create(data) {
    try {
      const query = `
        INSERT INTO ${this.tableName} (
          primary_category_name,
          description,
          image,
          active,
          sow,
          rendering_img,
          sort_order,
          login_req,
          created_on,
          created_by,
          branch_id,
          company_id,
          home_page
        )
        VALUES (
          @name,
          @description,
          @image,
          @active,
          @sow,
          @rendering_img,
          @sort_order,
          @login_req,
          GETDATE(),
          @created_by,
          @branch_id,
          @company_id,
          @home_page
        );

        SELECT SCOPE_IDENTITY() as id;
      `;

      const params = [
        {
          name: "name",
          type: sql.VarChar(255),
          value: data.primaryCategoriesName,
        },
        {
          name: "description",
          type: sql.VarChar(sql.MAX),
          value: data.description || "",
        },
        {
          name: "image",
          type: sql.VarChar(500),
          value: data.image || "assets/img/no-image.png",
        },
        { name: "active", type: sql.VarChar(10), value: data.active || "1" },
        { name: "sow", type: sql.VarChar(10), value: data.sow || "1" },
        {
          name: "rendering_img",
          type: sql.VarChar(500),
          value: data.renderingImg || "",
        },
        { name: "sort_order", type: sql.Int, value: data.sortOrder || 0 },
        {
          name: "login_req",
          type: sql.VarChar(10),
          value: data.loginReq || "0",
        },
        { name: "created_by", type: sql.Int, value: data.createdBy || 1 },
        { name: "branch_id", type: sql.Int, value: data.branchId || 1 },
        { name: "company_id", type: sql.Int, value: data.companyId || 1 },
        {
          name: "home_page",
          type: sql.VarChar(10),
          value: data.homePage || "0",
        },
      ];

      const result = await db.executeQuery(query, params);

      return { id: result[0].id, ...data };
    } catch (error) {
      throw error;
    }
  }

  // ✅ Update category
  async update(id, data) {
    try {
      let setClause = "";
      const params = [];
      let paramIndex = 1;

      Object.keys(data).forEach((key) => {
        if (data[key] !== undefined) {
          if (setClause) setClause += ", ";

          setClause += `${this.mapField(key)} = @param${paramIndex}`;

          params.push({
            name: `param${paramIndex}`,
            type: this.getSqlType(key),
            value: data[key],
          });

          paramIndex++;
        }
      });

      setClause += ", modified_on = GETDATE()";

      params.push({ name: "id", type: sql.Int, value: id });

      const query = `
        UPDATE ${this.tableName}
        SET ${setClause}
        WHERE id = @id
      `;

      await db.executeQuery(query, params);

      return this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  // ✅ Soft delete
  async delete(id, userId = 1) {
    try {
      const query = `
        UPDATE ${this.tableName}
        SET active = '0',
            disabled_by = @userId,
            disabled_on = GETDATE()
        WHERE id = @id
      `;

      const params = [
        { name: "id", type: sql.Int, value: id },
        { name: "userId", type: sql.Int, value: userId },
      ];

      await db.executeQuery(query, params);
      return true;
    } catch (error) {
      throw error;
    }
  }

  // ✅ Field mapping (JS → DB)
  mapField(field) {
    const map = {
      primaryCategoriesName: "primary_category_name",
      renderingImg: "rendering_img",
      sortOrder: "sort_order",
      loginReq: "login_req",
      createdBy: "created_by",
      modifiedBy: "modified_by",
      branchId: "branch_id",
      companyId: "company_id",
      homePage: "home_page",
    };

    return map[field] || field;
  }

  // ✅ SQL types
  getSqlType(field) {
    const types = {
      primaryCategoriesName: sql.VarChar(255),
      description: sql.VarChar(sql.MAX),
      image: sql.VarChar(500),
      active: sql.VarChar(10),
      sow: sql.VarChar(10),
      renderingImg: sql.VarChar(500),
      sortOrder: sql.Int,
      loginReq: sql.VarChar(10),
      createdBy: sql.Int,
      modifiedBy: sql.Int,
      branchId: sql.Int,
      companyId: sql.Int,
      homePage: sql.VarChar(10),
    };

    return types[field] || sql.VarChar(255);
  }
}

module.exports = new PrimaryCategory();

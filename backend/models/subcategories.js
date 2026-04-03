const db = require("../config/database");
const sql = require("mssql");

class SubCategory {
  constructor() {
    this.tableName = "subcategories";
  }

  // ✅ Create SubCategory
  async create(data) {
    try {
      // 🔹 Auto increment ID
      const counterQuery = `
        UPDATE counter
        SET seq = seq + 1
        OUTPUT INSERTED.seq
        WHERE name = 'subcategory_id'
      `;

      const counterResult = await db.executeQuery(counterQuery);
      const id = counterResult[0].seq;

      const query = `
        INSERT INTO ${this.tableName} (
          id,
          description,
          image,
          active,
          sow,
          subCategoryName,
          renderingImg,
          sortOrder,
          loginReq,
          homePage,
          categoryName,
          categoryId,
          primaryCategoryname,
          primaryCategoryId,
          createdOn,
          createdBy,
          modifiedOn,
          modifiedBy,
          branchId,
          companyId
        )
        VALUES (
          @id,
          @description,
          @image,
          @active,
          @sow,
          @subCategoryName,
          @renderingImg,
          @sortOrder,
          @loginReq,
          @homePage,
          @categoryName,
          @categoryId,
          @primaryCategoryname,
          @primaryCategoryId,
          GETDATE(),
          @createdBy,
          GETDATE(),
          @modifiedBy,
          @branchId,
          @companyId
        )
      `;

      const params = [
        { name: "id", type: sql.Int, value: id },
        {
          name: "description",
          type: sql.NVarChar(sql.MAX),
          value: data.description || "",
        },
        {
          name: "image",
          type: sql.NVarChar(500),
          value: data.image || "assets/img/no-image.png",
        },
        { name: "active", type: sql.VarChar(10), value: data.active || "1" },
        { name: "sow", type: sql.VarChar(10), value: data.sow || "1" },
        {
          name: "subCategoryName",
          type: sql.NVarChar(200),
          value: data.subCategoryName,
        },
        {
          name: "renderingImg",
          type: sql.NVarChar(500),
          value: data.renderingImg || "",
        },
        {
          name: "sortOrder",
          type: sql.VarChar(10),
          value: data.sortOrder || "0",
        },
        {
          name: "loginReq",
          type: sql.VarChar(10),
          value: data.loginReq || "0",
        },
        {
          name: "homePage",
          type: sql.VarChar(10),
          value: data.homePage || "0",
        },
        {
          name: "categoryName",
          type: sql.NVarChar(200),
          value: data.categoryName || "",
        },
        { name: "categoryId", type: sql.Int, value: data.categoryId },
        {
          name: "primaryCategoryname",
          type: sql.NVarChar(200),
          value: data.primaryCategoryname || "",
        },
        {
          name: "primaryCategoryId",
          type: sql.Int,
          value: data.primaryCategoryId || null,
        },
        { name: "createdBy", type: sql.Int, value: data.createdBy || 1 },
        { name: "modifiedBy", type: sql.Int, value: data.modifiedBy || 1 },
        { name: "branchId", type: sql.Int, value: data.branchId || 1 },
        { name: "companyId", type: sql.Int, value: data.companyId || 1 },
      ];

      await db.executeQuery(query, params);

      return { id, ...data };
    } catch (error) {
      throw error;
    }
  }

  // ✅ Get all
  async getAll() {
    try {
      const query = `SELECT * FROM ${this.tableName} ORDER BY id DESC`;
      return await db.executeQuery(query);
    } catch (error) {
      throw error;
    }
  }

  // ✅ Get by ID
  async getById(id) {
    try {
      const query = `SELECT * FROM ${this.tableName} WHERE id = @id`;
      const params = [{ name: "id", type: sql.Int, value: id }];
      const result = await db.executeQuery(query, params);
      return result[0] || null;
    } catch (error) {
      throw error;
    }
  }

  // ✅ Update
  async update(id, data) {
    try {
      let setClause = "";
      const params = [];
      let index = 1;

      Object.keys(data).forEach((key) => {
        if (data[key] !== undefined) {
          if (setClause) setClause += ", ";
          setClause += `${key} = @param${index}`;
          params.push({
            name: `param${index}`,
            type: sql.NVarChar(sql.MAX),
            value: data[key],
          });
          index++;
        }
      });

      setClause += ", modifiedOn = GETDATE()";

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
  async delete(id) {
    try {
      const query = `
        UPDATE ${this.tableName}
        SET active = '0', disabledOn = GETDATE()
        WHERE id = @id
      `;

      const params = [{ name: "id", type: sql.Int, value: id }];
      await db.executeQuery(query, params);

      return true;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new SubCategory();

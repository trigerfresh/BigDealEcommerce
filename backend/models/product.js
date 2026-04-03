const db = require("../config/database");
const sql = require("mssql");

class Product {
  constructor() {
    this.tableName = "dbo.products";
  }

  //  GET ALL PRODUCTS (Pagination + Search)
  async getAllProducts(page = 1, limit = 10, search = "") {
    try {
      const offset = (page - 1) * limit;
      let whereClause = "WHERE 1=1";
      const params = [];

      if (search) {
        whereClause += ` AND (itemName LIKE @search OR brand LIKE @search)`;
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

  //  GET PRODUCT BY ID
  async getProductById(id) {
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

  //  CREATE PRODUCT
  async createProduct(data) {
    try {
      const query = `
        INSERT INTO ${this.tableName} (
          productid, itemName, brand, color,
          categoryId, subCategoryId, childCategoryId, primaryCategoryId,
          active, createdOn, createdBy
        )
        VALUES (
          @productid, @itemName, @brand, @color,
          @categoryId, @subCategoryId, @childCategoryId, @primaryCategoryId,
          @active, GETDATE(), @createdBy
        );
        SELECT SCOPE_IDENTITY() as id;
      `;

      const params = [
        { name: "productid", type: sql.Int, value: data.productid },
        { name: "itemName", type: sql.VarChar(255), value: data.itemName },
        { name: "brand", type: sql.VarChar(255), value: data.brand || "" },
        { name: "color", type: sql.VarChar(100), value: data.color || "" },

        {
          name: "categoryId",
          type: sql.UniqueIdentifier,
          value: data.categoryId,
        },
        {
          name: "subCategoryId",
          type: sql.UniqueIdentifier,
          value: data.subCategoryId,
        },
        {
          name: "childCategoryId",
          type: sql.UniqueIdentifier,
          value: data.childCategoryId,
        },
        {
          name: "primaryCategoryId",
          type: sql.UniqueIdentifier,
          value: data.primaryCategoryId,
        },

        { name: "active", type: sql.VarChar(10), value: data.active || "1" },
        { name: "createdBy", type: sql.Int, value: data.createdBy || 1 },
      ];

      const result = await db.executeQuery(query, params);

      return { id: result[0].id, ...data };
    } catch (error) {
      throw error;
    }
  }

  //  UPDATE PRODUCT
  async updateProduct(id, data) {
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

      setClause += ", modifiedOn = GETDATE()";

      params.push({ name: "id", type: sql.Int, value: id });

      const query = `
        UPDATE ${this.tableName}
        SET ${setClause}
        WHERE id = @id
      `;

      await db.executeQuery(query, params);

      return this.getProductById(id);
    } catch (error) {
      throw error;
    }
  }

  //  DELETE PRODUCT
  async deleteProduct(id) {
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

  //  FIELD MAPPING (JS → SQL)
  mapField(field) {
    const map = {
      itemName: "itemName",
      categoryId: "categoryId",
      subCategoryId: "subCategoryId",
      childCategoryId: "childCategoryId",
      primaryCategoryId: "primaryCategoryId",
      createdBy: "createdBy",
      modifiedBy: "modifiedBy",
    };

    return map[field] || field;
  }

  //  SQL TYPES
  getSqlType(field) {
    const types = {
      productid: sql.Int,
      itemName: sql.VarChar(255),
      brand: sql.VarChar(255),
      color: sql.VarChar(100),

      categoryId: sql.UniqueIdentifier,
      subCategoryId: sql.UniqueIdentifier,
      childCategoryId: sql.UniqueIdentifier,
      primaryCategoryId: sql.UniqueIdentifier,

      active: sql.VarChar(10),
      createdBy: sql.Int,
      modifiedBy: sql.Int,
    };

    return types[field] || sql.VarChar(255);
  }
}

module.exports = new Product();

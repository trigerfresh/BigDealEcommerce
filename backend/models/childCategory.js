const db = require("../config/database");
const sql = require("mssql");

class ChildCategory {
  constructor() {
    this.tableName = "child_categories";
  }

  async create(data) {
    const query = `
      INSERT INTO ${this.tableName} (
        childCategoryName, description, image, active, sow,
        renderingImg, sortOrder, loginReq, homePage,
        subCategoryname, subCategoryId,
        categoryName, categoryId,
        primaryCategoryname, primaryCategoryId,
        createdOn, createdBy, modifiedOn, modifiedBy,
        branchId, companyId
      )
      OUTPUT INSERTED.id
      VALUES (
        @childCategoryName, @description, @image, @active, @sow,
        @renderingImg, @sortOrder, @loginReq, @homePage,
        @subCategoryname, @subCategoryId,
        @categoryName, @categoryId,
        @primaryCategoryname, @primaryCategoryId,
        GETDATE(), @createdBy, GETDATE(), @modifiedBy,
        @branchId, @companyId
      )
    `;

    const params = [
      {
        name: "childCategoryName",
        type: sql.NVarChar(255),
        value: data.childCategoryName,
      },
      {
        name: "description",
        type: sql.NVarChar(sql.MAX),
        value: data.description || "",
      },
      { name: "image", type: sql.NVarChar(500), value: data.image || "" },
      { name: "active", type: sql.VarChar(10), value: data.active || "1" },
      { name: "sow", type: sql.VarChar(10), value: data.sow || "1" },
      {
        name: "renderingImg",
        type: sql.NVarChar(500),
        value: data.renderingImg || "",
      },
      {
        name: "sortOrder",
        type: sql.VarChar(50),
        value: data.sortOrder || "0",
      },
      { name: "loginReq", type: sql.VarChar(10), value: "0" },
      { name: "homePage", type: sql.VarChar(10), value: data.homePage || "0" },
      {
        name: "subCategoryname",
        type: sql.NVarChar(255),
        value: data.subCategoryname,
      },
      { name: "subCategoryId", type: sql.Int, value: data.subCategoryId },
      {
        name: "categoryName",
        type: sql.NVarChar(255),
        value: data.categoryName,
      },
      { name: "categoryId", type: sql.Int, value: data.categoryId },
      {
        name: "primaryCategoryname",
        type: sql.NVarChar(255),
        value: data.primaryCategoryname,
      },
      {
        name: "primaryCategoryId",
        type: sql.Int,
        value: data.primaryCategoryId,
      },
      { name: "createdBy", type: sql.Int, value: 1 },
      { name: "modifiedBy", type: sql.Int, value: 1 },
      { name: "branchId", type: sql.Int, value: 1 },
      { name: "companyId", type: sql.Int, value: 1 },
    ];

    const result = await db.executeQuery(query, params);
    return result[0];
  }

  async getById(id) {
    const query = `SELECT * FROM ${this.tableName} WHERE id = @id`;
    const result = await db.executeQuery(query, [
      { name: "id", type: sql.Int, value: id },
    ]);
    return result[0] || null;
  }

  async update(id, data) {
    let setClause = "";
    const params = [];
    let i = 1;

    for (let key in data) {
      setClause += `${key}=@p${i},`;
      params.push({
        name: `p${i}`,
        type: sql.NVarChar(sql.MAX),
        value: data[key],
      });
      i++;
    }

    setClause += "modifiedOn=GETDATE()";

    params.push({ name: "id", type: sql.Int, value: id });

    const query = `UPDATE ${this.tableName} SET ${setClause} WHERE id=@id`;
    await db.executeQuery(query, params);

    return this.getById(id);
  }

  async delete(id) {
    const query = `
      UPDATE ${this.tableName}
      SET active='0', disabledOn=GETDATE()
      WHERE id=@id
    `;
    await db.executeQuery(query, [{ name: "id", type: sql.Int, value: id }]);
  }
}

module.exports = new ChildCategory();

const db = require("../config/database");
const sql = require("mssql");

class Banner {
  constructor() {
    this.tableName = "banners";
  }

  // ✅ CREATE
  async create(data) {
    try {
      // 🔹 Auto increment ID
      const counterQuery = `
        UPDATE counter
        SET seq = seq + 1
        OUTPUT INSERTED.seq
        WHERE name = 'banner_id'
      `;

      const counterResult = await db.executeQuery(counterQuery);
      const id = counterResult[0].seq;

      const query = `
        INSERT INTO ${this.tableName} (
          id, title, image, active, url,
          sortOrder, pageType, createdOn
        )
        VALUES (
          @id, @title, @image, @active, @url,
          @sortOrder, @pageType, GETDATE()
        )
      `;

      const params = [
        { name: "id", type: sql.Int, value: id },
        { name: "title", type: sql.NVarChar(255), value: data.title || "" },
        { name: "image", type: sql.NVarChar(500), value: data.image || "" },
        { name: "active", type: sql.VarChar(10), value: data.active || "1" },
        { name: "url", type: sql.NVarChar(500), value: data.url || "" },
        { name: "sortOrder", type: sql.Int, value: data.sortOrder || 0 },
        {
          name: "pageType",
          type: sql.NVarChar(sql.MAX),
          value: JSON.stringify(data.pageType || []),
        },
      ];

      await db.executeQuery(query, params);

      return { id, ...data };
    } catch (err) {
      throw err;
    }
  }

  // ✅ GET ACTIVE (pagination)
  async getActive(page = 1, limit = 20) {
    const offset = (page - 1) * limit;

    const total = await db.executeQuery(`
      SELECT COUNT(*) as total FROM ${this.tableName} WHERE active='1'
    `);

    const data = await db.executeQuery(
      `
      SELECT *
      FROM ${this.tableName}
      WHERE active='1'
      ORDER BY sortOrder ASC
      OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
    `,
      [
        { name: "offset", type: sql.Int, value: offset },
        { name: "limit", type: sql.Int, value: limit },
      ],
    );

    return {
      page,
      limit,
      total: total[0].total,
      totalPages: Math.ceil(total[0].total / limit),
      data,
    };
  }

  // ✅ GET RESTORE
  async getRestore(page = 1, limit = 20) {
    const offset = (page - 1) * limit;

    return await db.executeQuery(
      `
      SELECT *
      FROM ${this.tableName}
      WHERE active='0'
      ORDER BY sortOrder ASC
      OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
    `,
      [
        { name: "offset", type: sql.Int, value: offset },
        { name: "limit", type: sql.Int, value: limit },
      ],
    );
  }

  // ✅ GET BY ID
  async getById(id) {
    const result = await db.executeQuery(
      `SELECT * FROM ${this.tableName} WHERE id = @id`,
      [{ name: "id", type: sql.Int, value: id }],
    );
    return result[0] || null;
  }

  // ✅ UPDATE
  async update(id, data) {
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
  }

  // ✅ DELETE (SOFT)
  async delete(id) {
    await db.executeQuery(
      `
      UPDATE ${this.tableName}
      SET active='0', disabledOn=GETDATE()
      WHERE id=@id
    `,
      [{ name: "id", type: sql.Int, value: id }],
    );

    return true;
  }

  // ✅ SEARCH
  async search(query, active = "1") {
    return await db.executeQuery(
      `
      SELECT TOP 50 *
      FROM ${this.tableName}
      WHERE title LIKE @query AND active=@active
    `,
      [
        { name: "query", type: sql.NVarChar, value: `%${query}%` },
        { name: "active", type: sql.VarChar, value: active },
      ],
    );
  }
}

module.exports = new Banner();

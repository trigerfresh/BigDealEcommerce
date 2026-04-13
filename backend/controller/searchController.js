import db from '../config/database.js'
import sql from 'mssql'

export const searchProducts = async (req, res) => {
  try {
    const { q } = req.query
    if (!q) {
      return res.json({ success: true, data: [] })
    }
    const result = await db.executeQuery(
      `SELECT p.productid, p.item_name, p.subtitle, 
      p.category, b.sale_price, b.mrp_price, b.sku_code, 
      CONCAT('https://orozone.in/uatcms/', ISNULL(p.image1, '')) AS image1
      FROM products p left join product_detail_description b ON p.productid = b.product_id
      WHERE item_name LIKE '%' + @q + '%'`,
      [{ name: 'q', type: sql.NVarChar, value: q }],
    )
    res.json({
      success: true,
      data: result,
    })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

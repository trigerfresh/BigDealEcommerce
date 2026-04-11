import sql from 'mssql'
import db from '../config/database.js'

export const getUsersOrders = async (req, res) => {
  try {
    const userEmail = req.user.email

    const query = `SELECT order_id, order_date, product_name, sale_price, payment_mode, qty, approved FROM ecommerce_orders WHERE email_id = @email ORDER BY order_date DESC`

    const result = await db.executeQuery(query, [
      { name: 'email', type: sql.NVarChar, value: userEmail },
    ])
    res.json({
      success: true,
      data: result,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server Error.' })
  }
}

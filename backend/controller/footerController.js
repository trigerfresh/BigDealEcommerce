import db from '../config/database.js'

export const getFooterDetails = async (req, res) => {
  try {
    const query = `SELECT TOP 1 * FROM settings`

    const result = await db.executeQuery(query)

    res.status(200).json({
      success: true,
      data: result,
    })
  } catch (err) {
    console.error('Footer API Error:', err)

    res.status(500).json({
      success: false,
      message: 'Server Error',
    })
  }
}

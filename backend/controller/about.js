import db from '../config/database.js'

export const getAbout = async (req, res) => {
  try {
    const query = `SELECT TOP 1 * from static_pages`
    const result = await db.executeQuery(query)
    res.status(200).json({
      success: false,
      data: result,
    })
  } catch (err) {
    console.error('About page error : ', err)
    res.status.json({
      success: false,
      message: 'Server Error',
    })
  }
}

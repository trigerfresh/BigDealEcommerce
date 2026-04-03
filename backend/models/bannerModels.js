import db from '../config/database.js'
import sql from 'mssql'

export const getBanners = async () => {
  try {
    const query = `
      SELECT 
        id,
        title,
        image,
        sort_order,
        page_type,
        title_color,
        url
      FROM dbo.banners
      WHERE active = '0'
    `

    const params = [{ name: 'page', type: sql.VarChar, value: 'Home' }]

    const result = await db.executeQuery(query, params)

    return result
  } catch (error) {
    console.error('❌ Model Error:', error.message)
    throw error
  }
}

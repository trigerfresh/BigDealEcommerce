// import database from '../config/db.js'
import db from '../config/database.js'

export const getCategories = async () => {
  try {
    const query = `select * from primary_categories where active = '0' and sow = '1'`

    const result = await db.executeQuery(query)
    return result
  } catch (error) {
    console.error('❌ Model Error (Offer Banners):', error.message)
    throw error
  }
}

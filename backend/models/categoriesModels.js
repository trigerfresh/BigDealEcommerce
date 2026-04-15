// import database from '../config/db.js'
import db from '../config/database.js'
import sql from 'mssql'

export const getCategories = async () => {
  try {
    const query = `select * from primary_categories where active = '0' and sow = '1'`

    const result = await db.executeQuery(query)
    return result
  } catch (error) {
    console.error(' Model Error primary categories:', error.message)
    throw error
  }
}

// Subcategories
export const getSubCategories = async (categoryName) => {
  try {
    const query = `SELECT * from categories 
    WHERE category = @categoryName AND active = 0 and sow = 1`
    const result = await db.executeQuery(query, [
      { name: 'categoryName', type: sql.NVarChar, value: categoryName },
    ])
    return result
  } catch (err) {
    console.error('Model Error sub categories:', err.message)
    throw err
  }
}

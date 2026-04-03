// import database from '../config/db.js'
import db from '../config/database.js'
import sql from 'mssql'

export const getdealsProducts = async () => {
  try {
    const query = `select * from products where deals = '1'`
    const result = await db.executeQuery(query)
    return result
  } catch (error) {
    console.error('Model Error : ', error.message)
    throw error
  }
}

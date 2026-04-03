import db from '../config/database.js'
import sql from 'mssql'

export const getTestimonials = async () => {
  try {
    const query = `select * from testimonial where active = '0'`

    const result = await db.executeQuery(query)

    return result
  } catch (error) {
    console.error('Model Error : ', error.message)
    throw error
  }
}

// import database from '../config/db.js'
import db from '../config/database.js'
import sql from 'mssql'

export const getNewProducts = async () => {
  try {
    const query = `select * from products where new_arrival = '1'`

    const result = await db.executeQuery(query)

    return result
  } catch (error) {
    console.error('Model Error : ', error.message)
    throw error
  }
}

export const getSpecialProducts = async () => {
  try {
    const query = `select *  from products where special = '1'`

    const result = await db.executeQuery(query)

    return result
  } catch (error) {
    console.error('Model Error : ', error.message)
    throw error
  }
}

export const getFeaturedProduct = async () => {
  try {
    const query = `select * from products where featured = 1`

    const result = await db.executeQuery(query)
    return result
  } catch (err) {
    console.error('Model Error', err.message)
  }
}

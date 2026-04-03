import sql from 'mssql'
import db from '../config/database.js'

// Find users
export const findUserByEmail = async (email) => {
  const query = `SELECT * FROM users WHERE email = @email`

  const result = await db.executeQuery(query, [
    { name: 'email', type: sql.NVarChar, value: email },
  ])

  return result[0]
}

// Create user
export const createUser = async (data) => {
  const query = `
    INSERT INTO users (
      fullname, email, password, city, phone,
      active, registration_date
    )
    OUTPUT INSERTED.*
    VALUES (
      @fullname, @email, @password, @city, @phone,
      @active, GETDATE()
    )
  `

  const result = await db.executeQuery(query, [
    { name: 'fullname', type: sql.NVarChar, value: data.fullname || null },
    { name: 'email', type: sql.NVarChar, value: data.email },
    { name: 'password', type: sql.NVarChar, value: data.password },
    { name: 'city', type: sql.NVarChar, value: data.city || null },
    { name: 'phone', type: sql.NVarChar, value: data.phone || null },
    { name: 'active', type: sql.NVarChar, value: '1' },
    {
      name: 'unique_code',
      type: sql.NVarChar,
      value: 'USR_' + Date.now(),
    },
  ])

  return result[0]
}

// Update login tracking
export const updateLogin = async (id, ip) => {
  const query = `
    UPDATE users
    SET last_login = GETDATE(),
        last_login_ip = @ip
    WHERE id = @id
  `

  await db.executeNonQuery(query, [
    { name: 'id', type: sql.BigInt, value: id },
    { name: 'ip', type: sql.NVarChar, value: ip },
  ])
}

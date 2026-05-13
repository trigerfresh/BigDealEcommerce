import express from 'express'
import sql from 'mssql'
import db from '../config/database.js'

const router = express.Router()

router.post('/contact', async (req, res) => {
  try {
    const { cusname, cusemail, cusphone, cusmessage, cusaddress } = req.body

    const pool = await db.connect()

    await pool
      .request()
      .input('cusname', sql.NVarChar, cusname)
      .input('cusemail', sql.NVarChar, cusemail)
      .input('cusphone', sql.NVarChar, cusphone)
      .input('cusmessage', sql.NVarChar, cusmessage)
      .input('cusaddress', sql.NVarChar, cusaddress).query(`
        INSERT INTO contact
        (
          cusname,
          cusemail,
          cusphone,
          cusmessage,
          created_on,
          contacted,
          cusaddress
        )
        VALUES
        (
          @cusname,
          @cusemail,
          @cusphone,
          @cusmessage,
          GETDATE(),
          'N',
          @cusaddress
        )
      `)

    res.json({
      success: true,
      message: 'Contact Saved Successfully',
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      success: false,
      message: 'Server Error',
    })
  }
})

export default router

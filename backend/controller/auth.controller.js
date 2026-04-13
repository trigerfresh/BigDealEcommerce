import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import {
  findUserByEmail,
  createUser,
  updateLogin,
} from '../models/user.model.js'
import sql from 'mssql'
import db from '../config/database.js'
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET
const otpStore = new Map()

// Generate JWT
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    },
  )
}

// REGISTER
export const register = async (req, res) => {
  try {
    const {
      school,
      school_code,
      fullname,
      email,
      password,
      address,
      city,
      country,
      country_code,
      zipcode,
      phone,
      state,
      username,
    } = req.body

    // Check required fields
    if (!fullname || !email || !password) {
      return res
        .status(400)
        .json({ error: 'fullname, email, password required' })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Insert into dbo.register
    const query = `
      INSERT INTO dbo.register (
        school, school_code, fullname, email, password,
        address, city, country, country_code, zipcode,
        phone, state, username, active, registration_date
      )
      OUTPUT INSERTED.*
      VALUES (
        @school, @school_code, @fullname, @email, @password,
        @address, @city, @country, @country_code, @zipcode,
        @phone, @state, @username, @active, GETDATE()
      )
    `

    const params = [
      { name: 'school', type: sql.NVarChar, value: school || null },
      { name: 'school_code', type: sql.NVarChar, value: school_code || null },
      { name: 'fullname', type: sql.NVarChar, value: fullname },
      { name: 'email', type: sql.NVarChar, value: email },
      { name: 'password', type: sql.NVarChar, value: hashedPassword },
      { name: 'address', type: sql.NVarChar, value: address || null },
      { name: 'city', type: sql.NVarChar, value: city || null },
      { name: 'country', type: sql.NVarChar, value: country || null },
      { name: 'country_code', type: sql.NVarChar, value: country_code || null },
      { name: 'zipcode', type: sql.Int, value: zipcode || null },
      { name: 'phone', type: sql.NVarChar, value: phone || null },
      { name: 'state', type: sql.NVarChar, value: state || null },
      { name: 'username', type: sql.NVarChar, value: username || null },
      { name: 'active', type: sql.NVarChar, value: '1' },
    ]

    const result = await db.executeQuery(query, params)

    const user = result[0]

    // Generate JWT token
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: '1d',
    })

    res.json({
      message: 'User registered successfully',
      token,
      user: {
        id: user.id,
        fullname: user.fullname,
        email: user.email,
      },
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: error.message })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const users = await db.executeQuery(
      `SELECT * FROM dbo.register WHERE email = @email`,
      [{ name: 'email', type: sql.NVarChar, value: email }],
    )

    if (users.length === 0)
      return res.status(401).json({ error: 'Invalid email or password' })

    const user = users[0]

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch)
      return res.status(401).json({ error: 'Invalid email or password' })

    // ✅ OPTIONAL merge
    await db.executeNonQuery(
      `
      UPDATE Wishlist
      SET userid = @userid
      WHERE userid IS NULL
      AND ip_address = @ip_address
      AND computer_name = @computer_name
      `,
      [
        { name: 'userid', type: sql.NVarChar, value: String(user.id) },
        { name: 'ip_address', type: sql.NVarChar, value: req.ip },
        {
          name: 'computer_name',
          type: sql.NVarChar,
          value: req.headers['user-agent'],
        },
      ],
    )

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: '1d',
    })

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        fullname: user.fullname,
        email: user.email,
      },
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

//Send Otp to email
export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body

    const users = await db.executeQuery(
      `SELECT * FROM dbo.register WHERE email = @email`,
      [{ name: 'email', type: sql.NVarChar, value: email }],
    )
    if (users.length === 0) {
      return res.json({ success: true, message: 'If email exist, OTP sent.' })
    }

    // Generate 6 digit otp
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    const expiry = Date.now() + 5 * 60 * 1000
    otpStore.set(email, { otp, expiry })
    // console.log('OTP:', otp)

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'OTP for password reset.',
      html: `<h3>Your OTP is: ${otp}</h3><p>Valid for 5 minutes</h3>`,
    })

    res.json({ success: true, message: 'OTP sent' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: err.message })
  }
}

// RESET PASSWORD USING OTP
export const resetPasswordWithOtp = async (req, res) => {
  try {
    const { email, otp, password } = req.body

    const record = otpStore.get(email)
    if (!record) return res.status(400).json({ message: 'Invalid OTP' })

    if (Date.now() > record.expiry) {
      otpStore.delete(email)
      return res.status(400).json({ message: 'OTP expired' })
    }

    //  Hash new password
    const hashedPassword = await bcrypt.hash(password, 10)
    // Update password in existing register table
    await db.executeNonQuery(
      `UPDATE dbo.register SET password=@password WHERE email=@email`,
      [
        { name: 'password', type: sql.NVarChar, value: hashedPassword },
        { name: 'email', type: sql.NVarChar, value: email },
      ],
    )

    // Delete OTP from memory
    otpStore.delete(email)

    res.json({ success: true, message: 'Password updated successfully' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: err.message })
  }
}

//Update Profile

// ================= UPDATE PROFILE =================
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id
    const { fullname, phone, city, address, zipcode } = req.body

    // ✅ 1. Get existing user (for old image)
    const existingUser = await db.executeQuery(
      `SELECT picture FROM dbo.register WHERE id=@id`,
      [{ name: 'id', type: sql.Int, value: userId }],
    )

    if (!existingUser.length) {
      return res.status(404).json({ message: 'User not found' })
    }

    const oldImage = existingUser[0].picture

    // ✅ 2. Decide image (IMPORTANT FIX)
    const picture = req.file ? req.file.filename : oldImage

    // ✅ 3. Update query
    const query = `
      UPDATE dbo.register 
      SET 
        fullname = @fullname,
        phone = @phone,
        city = @city,
        address = @address,
        zipcode = @zipcode,
        picture = @picture
      WHERE id = @id
    `

    const params = [
      { name: 'fullname', type: sql.NVarChar, value: fullname },
      { name: 'phone', type: sql.NVarChar, value: phone || null },
      { name: 'city', type: sql.NVarChar, value: city || null },
      { name: 'address', type: sql.NVarChar, value: address || null },
      { name: 'zipcode', type: sql.Int, value: zipcode || null },
      { name: 'picture', type: sql.NVarChar, value: picture },
      { name: 'id', type: sql.Int, value: userId },
    ]

    await db.executeNonQuery(query, params)

    // ✅ OPTIONAL: delete old image (if new uploaded)
    /*
    if (req.file && oldImage) {
      const fs = require('fs')
      const path = require('path')

      const oldPath = path.join(__dirname, '../uploads', oldImage)
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath)
      }
    }
    */

    res.json({
      success: true,
      message: 'Profile updated successfully',
      image: picture,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: err.message })
  }
}

// ================= GET PROFILE =================
export const getProfile = async (req, res) => {
  try {
    const userId = req.user.id

    const user = await db.executeQuery(
      `SELECT id, fullname, email, phone, city, address, zipcode, picture 
       FROM dbo.register 
       WHERE id = @id`,
      [{ name: 'id', type: sql.Int, value: userId }],
    )

    if (!user.length) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json({
      success: true,
      user: user[0],
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

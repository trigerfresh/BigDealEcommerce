import express from 'express'
import cors from 'cors'
import { fileURLToPath } from 'url'
import path from 'path'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import session from 'express-session'

import bannerRoutes from './routes/bannerRoutes.js'
import categoryRoutes from './routes/categoriesRoute.js'
import newproductRoutes from './routes/newProductRoutes.js'
import dealsproductRoutes from './routes/dealsProductRoutes.js'

import specailproductRoute from './routes/specialProductRoutes.js'
import feautredProductRouter from './routes/featuredProductRoutes.js'
import testimonialRouter from './routes/testimonialRoutes.js'
import authRoutes from './routes/auth.routes.js'
// (optional better structure)
import userRoutes from './routes/user.routes.js'
import wishListRoutes from './routes/wishlistRoute.js'

import db from './config/database.js'
import cartRoutes from './routes/cartRoutes.js'
import multer from 'multer'
import productRoutes from './routes/productsRoutes.js'
import checkoutRoutes from './routes/checkoutRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import searchRoute from './routes/searchRoutes.js'
import footerRoute from './routes/footerRoutes.js'
import aboutRoutes from './routes/aboutRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import blogRoutes from './routes/blogRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 2600

// ✅ Middleware
app.use(
  cors({
    origin: 'http://localhost:3100',
    credentials: true,
  }),
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

// ✅ Path setup
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// ✅ Static files
app.use(express.static(path.join(__dirname, '../FrontendB')))
app.use('/assets/img', express.static('img'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Serve uploaded files
app.use('/uploads', express.static('uploads'))

// ✅ Session
app.set('trust proxy', true)
app.use(
  session({
    secret: 'superSecretKey',
    resave: false,
    saveUninitialized: true,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
    },
  }),
)

// ✅ Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`)
  next()
})

// ✅ Root route
app.get('/', (req, res) => {
  res.send('API is running...')
})

// ✅ API ROUTES (VERY IMPORTANT: BEFORE 404)
app.use('/api', bannerRoutes)
app.use('/api', categoryRoutes)
app.use('/api', newproductRoutes)
app.use('/api', dealsproductRoutes)
app.use('/api', authRoutes)
app.use('/api', specailproductRoute)
app.use('/api', feautredProductRouter)
app.use('/api', testimonialRouter)
app.use('/api/auth', authRoutes) // register/login
app.use('/api/user', userRoutes) // protected routes
app.use('/api/cart', cartRoutes)
app.use('/api/wishlist', wishListRoutes)
app.use('/api/product', productRoutes)
app.use('/admin', categoryRoutes)
app.use('/api', checkoutRoutes)
app.use('/api', orderRoutes)
app.use('/api', searchRoute)
app.use('/api', footerRoute)
app.use('/api', aboutRoutes)
app.use('/api', contactRoutes)
app.use('/api', blogRoutes)

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.url}`,
  })
})

// ❗ Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({
    success: false,
    message: 'Internal server error',
  })
})

// ✅ Start server
const startServer = async () => {
  try {
    console.log('🚀 Starting server...')

    try {
      await db.connect()
      console.log('✅ Database connected successfully')
    } catch (dbError) {
      console.warn('⚠️ Database connection failed:', dbError.message)
    }

    app.listen(PORT, () => {
      console.log(`✅ Server is running on port ${PORT}`)
      console.log(`👉 http://localhost:${PORT}/api/offer-banners`)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error.message)
    process.exit(1)
  }
}

startServer()

export default app

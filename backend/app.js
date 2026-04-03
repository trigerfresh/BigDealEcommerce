import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import 'dotenv/config'
import { connectDB } from './utils/dbConnection.js'
import cors from 'cors'
import adminRoute from './routes/adminRoutes.js'
import cookieParser from 'cookie-parser'
import sessionRoutes from './routes/sessionRoutes.js'
import cartRoutes from './routes/cartRoutes.js'
import forgotPasswordRoutes from './routes/forgotPasswordRoutes.js'
// import wishlistRoutes from './routes/wishlistRoutes.js'
import bannerRoutes from './routes/bannerRoutes.js'
import categoryRoutes from './routes/categoriesRoute.js'
import newproductRoutes from './routes/newProductRoutes.js'
import dealsproductRoutes from './routes/dealsProductRoutes.js'
import authRoutes from './routes/authRoutes.js'
import specailproductRoute from './routes/specialProductRoutes.js'
import feautredProductRouter from './routes/featuredProductRoutes.js'
import session from 'express-session'

const app = express()
const port = process.env.PORT || 5500

const mongoURL = process.env.MONGO_DB_URL
connectDB(mongoURL)

app.use(express.urlencoded({ extended: true }))
// app.use(cors());
app.use(
  cors({
    origin: 'http://localhost:3100', // your React port
    credentials: true,
  }),
)
app.use(cookieParser())
app.use(express.json())

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Serve the CMS folder
app.use(express.static(path.join(__dirname, '../FrontendB')))

app.use('/assets/img', express.static('img'))
app.use('/admin', adminRoute)

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'FrontendB', 'index.html'))
})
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
app.use(express.urlencoded({ extended: true }))
app.use('/api/cart', cartRoutes)
// app.use('/wishlist', wishlistRoutes)
app.use('/session', sessionRoutes)
app.use('/password', forgotPasswordRoutes)

app.use('/api', bannerRoutes)
app.use('/api', categoryRoutes)
app.use('/api', newproductRoutes)
app.use('/api', dealsproductRoutes)
app.use('/api', authRoutes)
app.use('/api', specailproductRoute)
app.use('/api', feautredProductRouter)

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`)
})

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from 'react-router-dom'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import Home from './Component_eight/Home'
import Header from './Component_home/Home'
import Home_nine from './Component_nine/Home'
import Home_five from './Component_five/Home'

import { useEffect } from 'react'

import Layout3 from './components-layout3/layout3'
import ChildCategoryPage from './components-layout3/pages/ChildCategories'
import SubCategoryPage from './components-layout3/pages/SubCategories'
import CategoryPage from './components-layout3/pages/Category'
import Home3 from './components-layout3/Home3'
// import ForgotPassword from './components-layout3/components/PopUp/ForgotPassword'
import Register from './components-layout3/components/PopUp/Register'
import Login from './components-layout3/components/PopUp/Login'
// import CartPage from './components-layout3/components/PopUp/CartPage'
import Checkout from './components-layout3/components/PopUp/Checkout'
import ProductDetails from './components-layout3/pages/Products'
// import AllProduct from './components-layout3/pages/AllProducts'
// import Profile from './components-layout3/components/PopUp/Proflie'
// import WishlistPage from './components-layout3/components/PopUp/AddtoWishlist'

import Home_tools from './Components_tools/Home'
import Home_kids from './Component_kids/Home'
import Home_grocery from './Component_grocery/Home'
import Home_two from './Component_two/Home_two'
import Home_four from './Component_four/Home_four'
import Home_pets from './Component_pets/Home_pets'
import Home_farming from './Components_farming/Home_farming'
import Home_vegetables from './Component_vegetables/Home_vegetables'
import Home_digi from './Digital_market/Home_digi'
import Home_1 from './Component_home/Home_1'
import RegisterPage from './Component_home/RegisterPage'
import { CartProvider } from './context/CartContext'
import CartPage from './pages/CartPage'
import WishList from './pages/WishList'
import ForgotPassword from './pages/ForgotPassword'
import Profile from './pages/Profile'
import ProductInfoPage from './pages/ProductInfoPage.jsx'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

// ================= THEME LOADER =================
const ThemeLoader = ({ children }) => {
  const location = useLocation()

  // ✅ Session handling (clean & single useEffect)
  useEffect(() => {
    let sessionId = localStorage.getItem('sessionId')

    if (!sessionId) {
      sessionId = crypto.randomUUID()
      localStorage.setItem('sessionId', sessionId)
    }

    fetch(`${BASE_URL}/session/create-session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'session-id': sessionId,
      },
      credentials: 'include',
    }).catch(() => {}) // avoid crash if API fails
  }, [])

  // ✅ Theme CSS loader (fixed)
  useEffect(() => {
    let themeHref = ''

    if (
      location.pathname.startsWith('/layout3') ||
      location.pathname.startsWith('/category') ||
      location.pathname.startsWith('/subcategory') ||
      location.pathname.startsWith('/child-category') ||
      location.pathname.startsWith('/product')
    ) {
      themeHref = '/assets/css/color3.css'
    } else if (location.pathname === '/') {
      themeHref = '/assets/css/color11.css'
    } else if (location.pathname === '/home_five') {
      themeHref = '/assets/css/color5.css'
    } else if (location.pathname === '/home_nine') {
      themeHref = '/assets/css/color8.css'
    } else if (location.pathname === '/home_eight') {
      themeHref = '/assets/css/color7.css'
    } else if (location.pathname === '/home_tools') {
      themeHref = '/assets/css/color10.css'
    } else if (location.pathname === '/home_kids') {
      themeHref = '/assets/css/color9.css'
    } else if (location.pathname === '/home_grocery') {
      themeHref = '/assets/css/color12.css'
    } else if (location.pathname === '/home_two') {
      themeHref = '/assets/css/color1.css'
    } else if (location.pathname === '/home_four') {
      themeHref = '/assets/css/color4.css'
    } else if (location.pathname === '/home_pets') {
      themeHref = '/assets/css/color13.css'
    } else if (location.pathname === '/home_farming') {
      themeHref = '/assets/css/color14.css'
    } else if (location.pathname === '/home_vegetables') {
      themeHref = '/assets/css/color6.css'
    } else if (location.pathname === '/home_digital') {
      themeHref = '/assets/css/color15.css'
    }

    if (!themeHref) return

    let link = document.getElementById('theme-css')

    // ✅ Create once
    if (!link) {
      link = document.createElement('link')
      link.id = 'theme-css'
      link.rel = 'stylesheet'
      document.head.appendChild(link)
    }

    // ✅ Only update href (no overlap issue)
    link.href = themeHref
  }, [location.pathname])

  return children
}

// ================= APP =================
function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ThemeLoader>
          <Routes>
            <Route path="/home_eight" element={<Home />} />
            <Route path="/" element={<Header />}>
              <Route index element={<Home_1 />} />

              <Route path="/wishlistPage" element={<WishList />} />
              <Route path="/cartPage" element={<CartPage />} />
              <Route path="/forgotPassword" element={<ForgotPassword />} />
              <Route path="/product/:id" element={<ProductInfoPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/profile" element={<Profile />} />
            </Route>

            {/* Login and register route */}
            <Route path="/login" element={<Login />} />

            <Route path="/home_five" element={<Home_five />} />
            <Route path="/home_nine" element={<Home_nine />} />
            <Route path="/home_tools" element={<Home_tools />} />
            <Route path="/home_kids" element={<Home_kids />} />
            <Route path="/home_grocery" element={<Home_grocery />} />
            <Route path="/home_two" element={<Home_two />} />
            <Route path="/home_four" element={<Home_four />} />
            <Route path="/home_pets" element={<Home_pets />} />
            <Route path="/home_farming" element={<Home_farming />} />
            <Route path="/home_vegetables" element={<Home_vegetables />} />
            <Route path="/home_digital" element={<Home_digi />} />

            {/* <Route
              path="/layout3/layout3"
              element={<Navigate to="/layout3" replace />}
            /> */}

            {/* <Route
              path="/layout3/*"
              element={
                <Layout3>
                  <Home3 />
                </Layout3>
              }
            /> */}

            {/* <Route
              path="/layout3/category/:primaryCategoryId"
              element={<CategoryPage />}
            /> */}

            {/* <Route
              path="/layout3/category/:primaryCategoryId/:categoryId"
              element={<SubCategoryPage />}
            /> */}

            {/* <Route
              path="/layout3/subcategory/:subCategoryId"
              element={<ChildCategoryPage />}
            /> */}

            {/* <Route path="/layout3/child-category/:id" element={<AllProduct />} /> */}

            {/* <Route path="/layout3/product/:id" element={<ProductDetails />} />
          <Route path="/layout3/forgot-password" element={<ForgotPassword />} /> */}
            {/* <Route path="/layout3/register" element={<Register />} /> */}
            {/* <Route path="/layout3/login" element={<Login />} />
          <Route path="/layout3/profile" element={<Profile />} />
          <Route path="/layout3/wishlist" element={<WishlistPage />} /> 
            {/* <Route path="/layout3/cart" element={<CartPage />} /> */}
            {/* <Route path="/layout3/checkout" element={<Checkout />} /> */}
          </Routes>
        </ThemeLoader>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App

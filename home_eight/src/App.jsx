import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import { CartProvider } from './context/CartContext'

import Header from './Component_home/Home'
import Home_1 from './Component_home/Home_1'
import Home_tools from './Components_tools/Home'
import Home_kids from './Component_kids/Home'
import Home_grocery from './Component_grocery/Home'
import Home_two from './Component_two/Home_two'
import Home_four from './Component_four/Home_four'
import Home_pets from './Component_pets/Home_pets'
import Home_farming from './Components_farming/Home_farming'
import Home_vegetables from './Component_vegetables/Home_vegetables'
import Home_digi from './Digital_market/Home_digi'
import Home_five from './Component_five/Home'
import Home_nine from './Component_nine/Home'
import Home_eight from './Component_eight/Home'

import CartPage from './pages/CartPage'
import WishList from './pages/WishList'
import ForgotPassword from './pages/ForgotPassword'
import Profile from './pages/Profile'
import ProductInfoPage from './pages/ProductInfoPage'
import Checkout from './pages/Checkout'
import RegisterPage from './Component_home/RegisterPage'
import Login from './components-layout3/components/PopUp/Login'
import Orders from './pages/Orders'
import Home3 from './components-layout3/Home3'
import SubCategories from './pages/categoriesPages/SubCategories'
import SubCategory from './pages/categoriesPages/SubCategory'
import ChildCategories from './pages/categoriesPages/ChildCategories'
import ProductInfoPage1 from './pages/categoriesPages/ProductInfoPage1'
import DealsProductInfo from './pages/DealsProductInfo'
import SearchPage from './pages/SearchPage'
import SpecailProductInfoPage from './pages/SpecailProductInfoPage'
import DealsViewMore from './pages/DealsViewMore'
import NewProductsViewMore from './pages/NewProductsViewMore'
import SpecialProductsViewMore from './pages/SpecialProductsViewMore'
import AboutUs from './pages/aboutUs'
import ContactPage from './pages/contactPage'
import Blogs from './pages/Blogs'
import BlogDetails from './pages/BlogDeatils'

// other home imports...

// ================= THEME HANDLER =================
const ThemeHandler = ({ children }) => {
  const location = useLocation()

  useEffect(() => {
    let themeHref = ''
    const path = location.pathname

    // ✅ Layout selection logic
    if (path.startsWith('/layout3')) {
      themeHref = '/assets/css/color3.css'
    } else if (
      path === '/' ||
      path.startsWith('/cartPage') ||
      path.startsWith('/checkout') ||
      path.startsWith('/wishlistPage') ||
      path.startsWith('/profile') ||
      path.startsWith('/forgotPassword') ||
      path.startsWith('/register') ||
      path.startsWith('/product') ||
      path.startsWith('/userOrders') ||
      path.startsWith('/category/') ||
      path.startsWith('/product-details/') ||
      path.startsWith('/subcategory/') ||
      path.startsWith('/childcategory/') ||
      path.startsWith('/newProduct/') ||
      path.startsWith('/deals/') ||
      path.startsWith('/special/') ||
      path.startsWith('/login') ||
      path.startsWith('/search') ||
      path.startsWith('/deals') ||
      path.startsWith('/newProducts') ||
      path.startsWith('/special') ||
      path.startsWith('/about') ||
      path.startsWith('/blogs') ||
      path.startsWith('/blog/:id') ||
      path.startsWith('/contact')
    ) {
      themeHref = '/assets/css/color11.css'
    } else if (path === '/home_five') themeHref = '/assets/css/color5.css'
    else if (path === '/home_nine') themeHref = '/assets/css/color8.css'
    else if (path === '/home_eight') themeHref = '/assets/css/color7.css'
    else if (path === '/home_tools') themeHref = '/assets/css/color10.css'
    else if (path === '/home_kids') themeHref = '/assets/css/color9.css'
    else if (path === '/home_grocery') themeHref = '/assets/css/color12.css'
    else if (path === '/home_two') themeHref = '/assets/css/color1.css'
    else if (path === '/home_four') themeHref = '/assets/css/color4.css'
    else if (path === '/home_pets') themeHref = '/assets/css/color13.css'
    else if (path === '/home_farming') themeHref = '/assets/css/color14.css'
    else if (path === '/home_vegetables') themeHref = '/assets/css/color6.css'
    else if (path === '/home_digital') themeHref = '/assets/css/color15.css'

    if (!themeHref) return

    // --- Dynamic Theme Switching Logic ---
    const oldLink = document.getElementById('dynamic-theme')

    // Agar same theme pehle se hi hai, toh kuch mat karo
    if (oldLink && oldLink.getAttribute('href') === themeHref) return

    const newLink = document.createElement('link')
    newLink.id = 'dynamic-theme' // ID hamesha same rakhein
    newLink.rel = 'stylesheet'
    newLink.type = 'text/css'
    newLink.href = themeHref

    // CSS load hone ka wait karein phir purani file hatayein
    newLink.onload = () => {
      const allThemeLinks = document.querySelectorAll(
        'link[id="dynamic-theme"]',
      )
      if (allThemeLinks.length > 1) {
        allThemeLinks[0].remove() // Pehle wali duplicate link remove karein
      }
    }

    document.head.appendChild(newLink)
  }, [location.pathname])

  return children
}

// ================= APP =================
function App() {
  return (
    <BrowserRouter>
      <ThemeHandler>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Header />}>
              <Route index element={<Home_1 />} />

              {/* ✅ Header routes */}
              <Route path="/wishlistPage" element={<WishList />} />
              <Route path="/cartPage" element={<CartPage />} />
              <Route path="/forgotPassword" element={<ForgotPassword />} />
              <Route path="/newProduct/:id" element={<ProductInfoPage />} />
              <Route path="/deals/:id" element={<DealsProductInfo />} />
              <Route path="/special/:id" element={<SpecailProductInfoPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/userOrders" element={<Orders />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/deals" element={<DealsViewMore />} />
              <Route path="/newProducts" element={<NewProductsViewMore />} />
              <Route path="/special" element={<SpecialProductsViewMore />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blog/:id" element={<BlogDetails />} />

              <Route path="/category/:name" element={<SubCategories />} />
              <Route
                path="/subcategory/:subcategory_name"
                element={<SubCategory />}
              />
              <Route
                path="/childcategory/:subcategory_name"
                element={<ChildCategories />}
              />
              <Route
                path="/product-details/:id"
                element={<ProductInfoPage1 />}
              />
            </Route>

            {/* login outside header */}
            {/* <Route path="/login" element={<Login />} /> */}

            <Route path="/home_five" element={<Home_five />} />
            <Route path="/home_nine" element={<Home_nine />} />
            <Route path="/home_eight" element={<Home_eight />} />
            <Route path="/home_tools" element={<Home_tools />} />
            <Route path="/home_kids" element={<Home_kids />} />
            <Route path="/home_grocery" element={<Home_grocery />} />
            <Route path="/home_two" element={<Home_two />} />
            <Route path="/home_four" element={<Home_four />} />
            <Route path="/home_pets" element={<Home_pets />} />
            <Route path="/home_farming" element={<Home_farming />} />
            <Route path="/home_vegetables" element={<Home_vegetables />} />
            <Route path="/home_digital" element={<Home_digi />} />
            <Route path="/layout3" element={<Home3 />} />
          </Routes>
        </CartProvider>
      </ThemeHandler>
    </BrowserRouter>
  )
}

export default App

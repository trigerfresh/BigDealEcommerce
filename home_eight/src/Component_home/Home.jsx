import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import NewsLetter_Popup from './newsletter_popup/NewsLetter_Popup.jsx'
import MainHeader from './HeaderCompnents/MainHeader'
import TopHeader from './HeaderCompnents/TopHeader'
import ShopBy from './HeaderCompnents/ShopBy'
import Footer_1 from './Footer/Footer_1.jsx'
import ScrollOnTop from './ScrollOnTop.jsx'

const Header = () => {
  const [loading, setLoading] = useState(true)
  const [showPopup, setShowPopup] = useState(false)
  const [categoryOpen, setCategoryOpen] = useState(false)
  const location = useLocation()

  const [screenSize, setScreenSize] = useState(window.innerWidth)

  // useEffect(() => {
  //   const handleResize = () => {
  //     setIsMobile(window.innerWidth < 768)
  //   }

  //   window.addEventListener('resize', handleResize)
  //   return () => window.removeEventListener('resize', handleResize)
  // }, [])

  useEffect(() => {
    const handleResize = () => {
      setScreenSize(window.innerWidth)
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isMobile = screenSize <= 768
  const isTablet = screenSize <= 1024

  useEffect(() => {
    if (!isMobile && !isTablet) {
      // ✅ Desktop pe hi auto open logic chalega
      if (location.pathname === '/') {
        setCategoryOpen(true)
      } else {
        setCategoryOpen(false)
      }
    }
    // ❌ Mobile pe kuch bhi auto mat karo
  }, [location.pathname, isMobile])

  useEffect(() => {
    if (isMobile) {
      setCategoryOpen(false) // ✅ mobile me always closed by default
    }
  }, [isMobile])

  const toggleSidebar = () => {
    setCategoryOpen((prev) => !prev)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)

      const popupShown = localStorage.getItem('popupShown')

      if (!popupShown) {
        setShowPopup(true)

        localStorage.setItem('popupShown', 'true')
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="loader-wrapper">
        <div>
          <img src="/assets/images/loader1.gif" alt="loader" />
        </div>
      </div>
    )
  }

  return (
    <div id="home">
      {/* ✅ Popup */}
      <NewsLetter_Popup show={showPopup} onClose={() => setShowPopup(false)} />
      <ScrollOnTop />
      {/* Header */}
      <header id="stickyheader" className="header-style2">
        {/* <div class="mobile-fix-option"></div> */}
        <TopHeader style={{ fontFamily: "'PT Sans', sans-serif" }} />
        <MainHeader
          toggleMenu={toggleSidebar}
          style={{ fontFamily: "'PT Sans', sans-serif" }}
        />
        <div className="category-header7">
          <ShopBy
            categoryOpen={categoryOpen}
            toggleMenu={toggleSidebar}
            style={{ fontFamily: "'PT Sans', sans-serif" }}
          />
        </div>
      </header>

      {/* Page */}
      <Outlet />

      {/* Footer */}
      <Footer_1 />
    </div>
  )
}

export default Header

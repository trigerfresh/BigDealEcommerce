import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'

import NewsLetter_Popup from './newsletter_popup/NewsLetter_Popup.jsx'
import MainHeader from './HeaderCompnents/MainHeader'
import TopHeader from './HeaderCompnents/TopHeader'
import ShopBy from './HeaderCompnents/ShopBy'
import Footer_1 from './Footer/Footer_1.jsx'
// import '../../../home_eight/public/assets/css/color11.css'

const Header = () => {
  const [loading, setLoading] = useState(true)
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)

      // ✅ CHECK localStorage
      const popupShown = localStorage.getItem('popupShown')

      if (!popupShown) {
        setShowPopup(true)

        // ✅ Save permanently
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

      {/* Header */}
      <header id="stickyheader" className="header-style2">
        <TopHeader style={{ fontFamily: "'PT Sans', sans-serif" }} />
        <MainHeader style={{ fontFamily: "'PT Sans', sans-serif" }} />
        <div className="category-header7">
          <ShopBy style={{ fontFamily: "'PT Sans', sans-serif" }} />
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

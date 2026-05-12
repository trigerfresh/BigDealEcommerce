import React, { useEffect, useState } from 'react'
import CategoryNav from './CategoryNav'
import NavImg from './NavImg'
import NavMenu from './NavMenu'
import SearchBar from './SearchBar'
import HeaderIcon from './HeaderIcon'
import { getUser } from '../../../utils/auth'
import { Link, useNavigate } from 'react-router-dom'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const [user, setUserState] = useState(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  const [openDropdown, setOpenDropdown] = useState(false)

  const navigate = useNavigate()

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev)
    setActiveMenu(null)
  }

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const closeSidebar = () => {
    setIsOpen(false)
    setActiveMenu(null)
  }

  useEffect(() => {
    const u = getUser()
    setUserState(u)
  }, [])

  return (
    <header id="stickyheader">
      {/* ===== TOP HEADER ===== */}
      <div className="mobile-fix-option"></div>

      <div
        className="top-header"
        style={{ backgroundColor: 'rgb(247, 182, 14)' }}
      >
        <div className="custom-container">
          <div className="row">
            <div className="col-xl-5 col-md-7 col-sm-6">
              <div className="top-header-left">
                <div className="shpping-order">
                  <h6>free shipping on order over $99</h6>
                </div>

                <div className="app-link">
                  <h6>Download aap</h6>
                  <ul>
                    <li>
                      <a href="#">
                        <i className="fa fa-apple"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fa fa-android"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fa fa-windows"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-xl-7 col-md-5 col-sm-6">
              <div className="top-header-right">
                <div className="top-menu-block">
                  <ul>
                    <li>
                      <a href="#">gift cards</a>
                    </li>
                    <li>
                      <a href="#">Notifications</a>
                    </li>
                    <li>
                      <a href="#">help & contact</a>
                    </li>
                    <li>
                      <a href="#">todays deal</a>
                    </li>
                    <li>
                      <a href="#">track order</a>
                    </li>
                    <li>
                      <a href="#">shipping</a>
                    </li>
                    <li>
                      <a href="#">easy returns</a>
                    </li>
                  </ul>
                </div>

                <div className="language-block">
                  {!user ? (
                    <li className="mobile-user m-1">
                      <Link to="/login">Login</Link>
                    </li>
                  ) : (
                    <li
                      className="mobile-user"
                      style={{
                        listStyle: 'none',
                        position: 'relative',
                      }}
                    >
                      <div
                        onClick={() => setOpenDropdown(!openDropdown)}
                        style={{
                          color: '#fff',
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: '600',
                          userSelect: 'none',
                        }}
                      >
                        My Account <i className="fa fa-angle-down"></i>
                      </div>

                      {openDropdown && (
                        <ul
                          style={{
                            position: 'absolute',
                            top: '35px',
                            right: 0,
                            background: '#fff',
                            minWidth: '100px',
                            padding: '8px 0',
                            margin: 0,
                            listStyle: 'none',
                            borderRadius: '6px',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
                            zIndex: 99999,
                            display: 'block',
                          }}
                        >
                          <li style={{ display: 'block' }}>
                            <Link
                              to="/profile"
                              style={{
                                display: 'block',
                                // width: '100%',
                                padding: '10px 15px',
                                color: '#000',
                                textDecoration: 'none',
                              }}
                            >
                              My Profile
                            </Link>
                          </li>

                          <li style={{ display: 'block' }}>
                            <Link
                              to="/wishlistPage"
                              style={{
                                display: 'block',
                                // width: '100%',
                                padding: '10px 15px',
                                color: '#000',
                                textDecoration: 'none',
                              }}
                            >
                              Wishlist
                            </Link>
                          </li>

                          <li style={{ display: 'block' }}>
                            <Link
                              to="/cartPage"
                              style={{
                                display: 'block',
                                // width: '100%',
                                padding: '10px 15px',
                                color: '#000',
                                textDecoration: 'none',
                              }}
                            >
                              Cart
                            </Link>
                          </li>
                        </ul>
                      )}
                    </li>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN HEADER (layout-header3) ===== */}
      <div className="layout-header3">
        <div className="custom-container">
          <div className="row align-items-center">
            <div className="col-12">
              <div className="main-menu">
                <CategoryNav />

                <NavImg />

                <NavMenu
                  isOpen={isOpen}
                  setIsOpen={setIsOpen}
                  activeMenu={activeMenu}
                  setActiveMenu={setActiveMenu}
                />
                {/* <NavMenu /> */}
                <SearchBar />

                <HeaderIcon toggleMenu={toggleSidebar} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

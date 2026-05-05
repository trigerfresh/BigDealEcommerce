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
                  <div className="language-dropdown">
                    <span
                      className="language-dropdown-click"
                      style={{ fontWeight: '100' }}
                    >
                      english{' '}
                      <i className="fa fa-angle-down" aria-hidden="true"></i>
                    </span>
                    <ul
                      className="language-dropdown-open"
                      style={{ display: 'none' }}
                    >
                      <li>
                        <a href="#">hindi</a>
                      </li>
                      <li>
                        <a href="#">english</a>
                      </li>
                      <li>
                        <a href="#">marathi</a>
                      </li>
                      <li>
                        <a href="#">spanish</a>
                      </li>
                    </ul>
                  </div>

                  <div className="curroncy-dropdown">
                    <span
                      className="curroncy-dropdown-click"
                      style={{ fontWeight: '100' }}
                    >
                      usd{' '}
                      <i className="fa fa-angle-down" aria-hidden="true"></i>
                    </span>
                    <ul
                      className="curroncy-dropdown-open"
                      style={{ display: 'none' }}
                    >
                      <li>
                        <a href="#">
                          <i className="fa fa-inr"></i> inr
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fa fa-usd"></i> usd
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fa fa-eur"></i> eur
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Profile */}
                {!user ? (
                  <li
                    className="mobile-user"
                    onClick={() => navigate('/login')}
                    style={{ cursor: 'pointer', marginRight: '6px' }}
                  >
                    <svg viewBox="0 0 512 512" width="20px">
                      {' '}
                      <path
                        d="M256,0c-74.439,0-135,60.561-135,135s60.561,135,135,135s135-60.561,135-135S330.439,0,256,0z M256,240
                  c-57.897,0-105-47.103-105-105c0-57.897,47.103-105,105-105c57.897,0,105,47.103,105,105C361,192.897,313.897,240,256,240z"
                      />
                      <path
                        d="M297.833,301h-83.667C144.964,301,76.669,332.951,31,401.458V512h450V401.458C435.397,333.05,367.121,301,297.833,301z
                  M451.001,482H451H61v-71.363C96.031,360.683,152.952,331,214.167,331h83.667c61.215,0,118.135,29.683,153.167,79.637V482z"
                      />{' '}
                    </svg>
                  </li>
                ) : (
                  <li className="mobile-user">
                    <Link to="/profile">
                      <img
                        src={
                          user.picture
                            ? `http://localhost:2600/uploads/${user.picture}`
                            : '/assets/img/download.png'
                        }
                        alt="user"
                        style={{
                          position: 'relative',
                          width: '40px',
                          height: '20px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          cursor: 'pointer',
                          border: '1px solid #ffffff',
                          left: isMobile ? '0px' : '10px',
                          top: isMobile ? '5px' : '0px',
                        }}
                      />
                    </Link>
                  </li>
                )}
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

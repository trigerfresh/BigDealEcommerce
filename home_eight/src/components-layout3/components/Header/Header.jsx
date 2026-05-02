import React, { useState } from 'react'
import CategoryNav from './CategoryNav'
import NavImg from './NavImg'
import NavMenu from './NavMenu'
import SearchBar from './SearchBar'
import HeaderIcon from './HeaderIcon'
const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev)
    setActiveMenu(null)
  }

  const closeSidebar = () => {
    setIsOpen(false)
    setActiveMenu(null)
  }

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

import React, { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'

const NavMenu = ({ isOpen, setIsOpen, activeMenu, setActiveMenu }) => {
  // const [isOpen, setIsOpen] = useState(false)
  // const [activeMenu, setActiveMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  const menuRef = useRef()

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 991) {
        setIsOpen(false) // mobile sidebar force close
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const $ = window.$

    if (!$ || !$.fn.smartmenus || !menuRef.current) return

    const $menu = $(menuRef.current)

    // ✅ INIT only if not already initialized
    if (!$menu.data('smartmenus')) {
      $menu.smartmenus()
    }

    $('.sidebar-bar').on('click', function () {
      $menu.toggleClass('open')
    })

    // ✅ CLEANUP on unmount
    return () => {
      if ($menu.data('smartmenus')) {
        $menu.smartmenus('destroy')
      }

      $('.sidebar-bar').off('click')
    }
  }, [])

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev)
    setActiveMenu(null)
  }

  return (
    <div className="menu-nav">
      <span className="toggle-nav-desc">
        <i className="fa fa-bars " onClick={toggleSidebar}></i>
      </span>
      <nav id="main-nav">
        <div className="toggle-nav">
          <i
            className="fa fa-bars sidebar-bar"
            onClick={() => setIsOpen(true)}
          ></i>
        </div>
        <ul
          id="main-menu"
          ref={menuRef}
          style={{
            transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
            transition: '0.3s',
            position: 'fixed',
            right: 0,
            top: 0,
          }}
          // className="sm pixelstrap desc-horizontal sm-vertical sm-blue"
          className={`sm pixelstrap desc-horizontal sm-vertical sm-blue ${isOpen ? 'open' : ''}`}
        >
          <li>
            <div
              className="desc-back text-right"
              // onClick={() => setActiveMenu(null)}
              onClick={() => setIsOpen(false)}
            >
              Back<i className="fa fa-angle-right ps-2" aria-hidden="true"></i>
            </div>
          </li>

          <li>
            <a
              className="dark-menu-item has-submenu"
              href="#"
              onClick={(e) => {
                e.preventDefault()
                setActiveMenu('home') // unique id
              }}
            >
              Home<span className="sub-arrow"></span>
            </a>
            <ul className={`submenu ${activeMenu === 'home' ? 'active' : ''}`}>
              <li>
                <a href="/">mega store 1</a>
              </li>
              <li>
                <a href="/home_two">mega store 2</a>
              </li>
              <li>
                <a href="/layout3">mega store 3</a>
              </li>
              <li>
                <a href="/home_four">mega store 4</a>
              </li>
              {/* <li>
                <a href="/layout3">mega store 5</a>
              </li> */}
              <li>
                <a href="/home_five">electronics</a>
              </li>
              <li>
                <a href="/home_vegetables">vegetable</a>
              </li>
              <li>
                <a href="/home_furniture">furniture</a>
              </li>
              <li>
                <a href="/home_cosmetic">cosmetic</a>
              </li>
              <li>
                <a href="/home_kids">kids</a>
              </li>
              <li>
                <a href="/home_tools">tools</a>
              </li>
              <li>
                <a href="/home_grocery">grocery</a>
              </li>
              <li>
                <a href="/home_pets">pets</a>
              </li>
              <li>
                <a href="/home_farming">farming</a>
              </li>
              <li>
                <a href="home_digital">digital marketplace</a>
              </li>
            </ul>
            <span
              className="scroll-up"
              style={{
                top: 'auto',
                left: '0px',
                marginLeft: '-192px',
                width: '188px',
                zIndex: 100,
                display: 'none',
                marginTop: '-105px',
                visibility: 'hidden',
              }}
            >
              <span className="scroll-up-arrow"></span>
            </span>
            <span
              className="scroll-down"
              style={{
                display: 'none',
                top: 'auto',
                left: '0px',
                marginLeft: '-192px',
                width: '188px',
                zIndex: 100,
                marginTop: '426px',
                visibility: 'hidden',
              }}
            >
              <span className="scroll-down-arrow"></span>
            </span>
          </li>

          <li>
            <a
              className="dark-menu-item has-submenu"
              href="/contact"
              id="sm-1777449377777052-3"
              aria-haspopup="true"
              aria-controls="sm-1777449377777052-4"
              aria-expanded="false"
            >
              contact
            </a>
          </li>

          <li className="mega">
            <a
              className="dark-menu-item has-submenu"
              href="/about"
              id="sm-1777449377777052-5"
              aria-haspopup="true"
              aria-controls="sm-1777449377777052-6"
              aria-expanded="false"
            >
              about
            </a>

            <span
              className="scroll-up"
              style={{
                top: 'auto',
                left: '0px',
                marginLeft: '-294.667px',
                width: '290.667px',
                zIndex: 100,
                display: 'none',
              }}
            ></span>
            <span
              className="scroll-down"
              style={{
                display: 'none',
                top: 'auto',
                left: '0px',
                marginLeft: '-294.667px',
                width: '290.667px',
                zIndex: 100,
              }}
            >
              <span className="scroll-down-arrow"></span>
            </span>
          </li>

          <li>
            <a
              className="dark-menu-item has-submenu"
              href="/blogs"
              id="sm-1777449377777052-19"
              aria-haspopup="true"
              aria-controls="sm-1777449377777052-20"
              aria-expanded="false"
            >
              blog
            </a>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default NavMenu

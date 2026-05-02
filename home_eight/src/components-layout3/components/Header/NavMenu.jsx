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
                <a href="megastore.html">mega store 5</a>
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
              href="#"
              id="sm-1777449377777052-3"
              aria-haspopup="true"
              aria-controls="sm-1777449377777052-4"
              aria-expanded="false"
            >
              shop<span className="sub-arrow"></span>
            </a>
            <ul
              id="sm-1777449377777052-4"
              role="group"
              aria-hidden="true"
              aria-labelledby="sm-1777449377777052-3"
              aria-expanded="false"
              className="sm-nowrap"
              style={{
                width: 'auto',
                display: 'none',
                top: 'auto',
                left: '0px',
                marginLeft: '-196px',
                marginTop: '-44.3333px',
                minWidth: '10em',
                maxWidth: '20em',
              }}
            >
              <li>
                <a href="category-page(left-sidebar).html">left sidebar</a>
              </li>
              <li>
                <a href="category-page(right-sidebar).html">right sidebar</a>
              </li>
              <li>
                <a href="category-page(no-sidebar).html">no sidebar</a>
              </li>
              <li>
                <a href="category-page(sidebar-popup).html">sidebar popup</a>
              </li>
              <li>
                <a href="category-page(metro).html">metro </a>
              </li>
              <li>
                <a href="category-page(full-width).html">full width </a>
              </li>
              <li>
                <a href="category-page(infinite-scroll).html">
                  infinite scroll
                </a>
              </li>
              <li>
                <a href="category-page(3-grid).html">3 grid</a>
              </li>
              <li>
                <a href="category-page(6-grid).html">6 grid</a>
              </li>
              <li>
                <a href="category-page(list-view).html">list view</a>
              </li>
            </ul>
          </li>

          <li className="mega">
            <a
              className="dark-menu-item has-submenu"
              href="#"
              id="sm-1777449377777052-5"
              aria-haspopup="true"
              aria-controls="sm-1777449377777052-6"
              aria-expanded="false"
            >
              product
              <span className="sub-arrow"></span>
            </a>
            <ul
              className="mega-menu full-mega-menu  sm-nowrap"
              id="sm-1777449377777052-6"
              role="group"
              aria-hidden="true"
              aria-labelledby="sm-1777449377777052-5"
              aria-expanded="false"
              style={{
                width: 'auto',
                display: 'none',
                top: 'auto',
                left: '0px',
                marginLeft: '-298.667px',
                marginTop: '-187px',
                minWidth: '10em',
                maxWidth: '20em',
              }}
            >
              <li>
                <div className="container">
                  <div className="row">
                    <div className="col mega-box">
                      <div className="link-section">
                        <div className="menu-title">
                          <h5>sidebar</h5>
                        </div>
                        <div className="menu-content">
                          <ul>
                            <li>
                              <a href="product-page(left-sidebar).html">
                                left sidebar
                              </a>
                            </li>
                            <li>
                              <a href="product-page(right-sidebar).html">
                                right sidebar
                              </a>
                            </li>
                            <li>
                              <a href="product-page(no-sidebar).html">
                                non sidebar
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col mega-box">
                      <div className="link-section">
                        <div className="menu-title">
                          <h5>bonus layout</h5>
                        </div>
                        <div className="menu-content">
                          <ul>
                            <li>
                              <a href="product-page(bundle).html">bundle</a>
                            </li>
                            <li>
                              <a href="product-page(image-swatch).html">
                                image swatch
                              </a>
                            </li>
                            <li>
                              <a href="product-page(vertical-tab).html">
                                vertical tab
                              </a>
                            </li>
                            <li>
                              <a href="product-page(video-thumbnail).html">
                                video thumbnail
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col mega-box">
                      <div className="link-section">
                        <div className="menu-title">
                          <h5>product layout </h5>
                        </div>
                        <div className="menu-content">
                          <ul>
                            <li>
                              <a href="product-page(4-image).html">4 image </a>
                            </li>
                            <li>
                              <a href="product-page(sticky).html">sticky</a>
                            </li>
                            <li>
                              <a href="product-page(accordian).html">
                                accordian
                              </a>
                            </li>
                            <li>
                              <a href="product-page(360-view).html">360 view</a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col mega-box">
                      <div className="link-section">
                        <div className="menu-title">
                          <h5>thumbnail image</h5>
                        </div>
                        <div className="menu-content">
                          <ul>
                            <li>
                              <a href="product-page(left-image).html">
                                left image
                              </a>
                            </li>
                            <li>
                              <a href="product-page(right-image).html">
                                right image
                              </a>
                            </li>
                            <li>
                              <a href="product-page(image-outside).html">
                                image outside
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col mega-box">
                      <div className="link-section">
                        <div className="menu-title">
                          <h5>3 column</h5>
                        </div>
                        <div className="menu-content">
                          <ul>
                            <li>
                              <a href="product-page(3-col-left).html">
                                thumbnail left
                              </a>
                            </li>
                            <li>
                              <a href="product-page(3-col-right).html">
                                thumbnail right
                              </a>
                            </li>
                            <li>
                              <a href="product-page(3-column).html">
                                thubnail bottom
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col mega-box">
                      <div className="link-section">
                        <div className="menu-title">
                          <h5>product element</h5>
                        </div>
                        <div className="menu-content">
                          <ul>
                            <li>
                              <a href="element-productbox.html">product box</a>
                            </li>
                            <li>
                              <a href="element-product-slider.html">
                                product slider
                              </a>
                            </li>
                            <li>
                              <a href="element-no_slider.html">no slider</a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row menu-banner">
                    <div className="col-lg-6">
                      <div>
                        <img
                          src="../assets/images/layout-2/menu-banner/1.jpg"
                          alt="menu-banner"
                          className="img-fluid"
                        />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div>
                        <img
                          src="../assets/images/layout-2/menu-banner/2.jpg"
                          alt="menu-banner"
                          className="img-fluid"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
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
            >
              <span className="scroll-up-arrow"></span>
            </span>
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

          <li className="mega">
            <a
              className="dark-menu-item has-submenu"
              href="#"
              id="sm-1777449377777052-7"
              aria-haspopup="true"
              aria-controls="sm-1777449377777052-8"
              aria-expanded="false"
            >
              features<span className="sub-arrow"></span>
            </a>
            <ul
              className="mega-menu full-mega-menu ratio_landscape sm-nowrap"
              id="sm-1777449377777052-8"
              role="group"
              aria-hidden="true"
              aria-labelledby="sm-1777449377777052-7"
              aria-expanded="false"
              style={{
                width: 'auto',
                display: 'none',
                top: 'auto',
                left: '0px',
                marginLeft: '-298.667px',
                marginTop: '-228px',
                minWidth: '10em',
                maxWidth: '20em',
              }}
            >
              <li>
                <div className="container">
                  <div className="row">
                    <div className="col mega-box">
                      <div className="link-section">
                        <div className="menu-title">
                          <h5>portfolio</h5>
                        </div>
                        <div className="menu-content">
                          <ul>
                            <li>
                              <a href="grid-2-col.html">portfolio grid 2</a>
                            </li>
                            <li>
                              <a href="grid-3-col.html">portfolio grid 3</a>
                            </li>
                            <li>
                              <a href="grid-4-col.html">portfolio grid 4</a>
                            </li>
                            <li>
                              <a href="grid-6-col.html">portfolio grid 6</a>
                            </li>
                            <li>
                              <a href="masonary-2-grid.html">mesonary grid 2</a>
                            </li>
                            <li>
                              <a href="masonary-3-grid.html">mesonary grid 3</a>
                            </li>
                            <li>
                              <a href="masonary-4-grid.html">mesonary grid 4</a>
                            </li>
                            <li>
                              <a href="masonary-fullwidth.html">
                                mesonary full width
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col mega-box">
                      <div className="link-section">
                        <div className="menu-title">
                          <h5>add to cart</h5>
                        </div>
                        <div className="menu-content">
                          <ul>
                            <li>
                              <a href="layout-5.html">cart modal popup</a>
                            </li>
                            <li>
                              <a href="layout-6.html">qty. counter </a>
                            </li>
                            <li>
                              <a href="index.html">cart top</a>
                            </li>
                            <li>
                              <a href="layout-2.html">cart bottom</a>
                            </li>
                            <li>
                              <a href="layout-3.html">cart left</a>
                            </li>
                            <li>
                              <a href="layout-4.html">cart right</a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col mega-box">
                      <div className="link-section">
                        <div className="menu-title">
                          <h5>shortcodes</h5>
                        </div>
                        <div className="menu-content">
                          <ul>
                            <li>
                              <a href="element-title.html">title</a>
                            </li>
                            <li>
                              <a href="element-banner.html">
                                collection banner
                              </a>
                            </li>
                            <li>
                              <a href="element-category.html">category</a>
                            </li>
                            <li>
                              <a href="element-service.html">service</a>
                            </li>
                            <li>
                              <a href="element-image-ratio.html">
                                image size ratio
                              </a>
                            </li>
                            <li>
                              <a href="element-tab.html">tab</a>
                            </li>
                            <li>
                              <a href="element-counter.html">counter</a>
                            </li>
                            <li>
                              <a href="element-pricingtable.html">
                                pricing table
                              </a>
                            </li>
                            <li>
                              <a href="element-team.html">team</a>
                            </li>
                            <li>
                              <a href="element-testimonial.html">testimonial</a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col mega-box">
                      <div className="link-section">
                        <div className="menu-title">
                          <h5>email template</h5>
                        </div>
                        <div className="menu-content">
                          <ul>
                            <li>
                              <a href="../email-template/email-order-success.html">
                                order success
                              </a>
                            </li>
                            <li>
                              <a href="../email-template/email-order-success-tow.html">
                                order success 2
                              </a>
                            </li>
                            <li>
                              <a href="../email-template/email-template.html">
                                email template
                              </a>
                            </li>
                            <li>
                              <a href="../email-template/email-template-tow.html">
                                email template 2
                              </a>
                            </li>
                          </ul>
                        </div>
                        <div className="menu-title menu-secon-title">
                          <h5>Easy to use</h5>
                        </div>
                        <div className="menu-content">
                          <ul>
                            <li>
                              <a href="button.html">element button</a>
                            </li>
                            <li>
                              <a href="instagram.html">element instagram</a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="col mega-box product ">
                      <div className="mega-img">
                        <img
                          src="../assets/images/layout-2/menu-banner/3.jpg"
                          alt="menu-banner"
                          className="img-fluid"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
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
            >
              <span className="scroll-up-arrow"></span>
            </span>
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
              href="#"
              id="sm-1777449377777052-9"
              aria-haspopup="true"
              aria-controls="sm-1777449377777052-10"
              aria-expanded="false"
            >
              pages<span className="sub-arrow"></span>
            </a>
            <ul
              id="sm-1777449377777052-10"
              role="group"
              aria-hidden="true"
              aria-labelledby="sm-1777449377777052-9"
              aria-expanded="false"
              className="sm-nowrap"
              style={{
                width: 'auto',
                display: 'none',
                top: 'auto',
                left: '0px',
                marginLeft: '-196px',
                marginTop: '-269px',
                minWidth: '10em',
                maxWidth: '20em',
              }}
            >
              <li>
                <a
                  href="#"
                  className="has-submenu"
                  id="sm-1777449377777052-11"
                  aria-haspopup="true"
                  aria-controls="sm-1777449377777052-12"
                  aria-expanded="false"
                >
                  invoice<span className="new-tag">new</span>
                  <span className="sub-arrow"></span>
                </a>
                <ul
                  id="sm-1777449377777052-12"
                  role="group"
                  aria-hidden="true"
                  aria-labelledby="sm-1777449377777052-11"
                  aria-expanded="false"
                >
                  <li>
                    <a href="../invoice-template/element-invoice.html">
                      invoice one
                    </a>
                  </li>
                  <li>
                    <a href="../invoice-template/element-invoice2.html">
                      invoice two
                    </a>
                  </li>
                  <li>
                    <a href="../invoice-template/element-invoice3.html">
                      invoice three
                    </a>
                  </li>
                  <li>
                    <a href="../invoice-template/element-invoice4.html">
                      invoice four
                    </a>
                  </li>
                  <li>
                    <a href="../invoice-template/element-invoice5.html">
                      invoice five
                    </a>
                  </li>
                </ul>
              </li>
              <li>
                <a
                  href="#"
                  className="has-submenu"
                  id="sm-1777449377777052-13"
                  aria-haspopup="true"
                  aria-controls="sm-1777449377777052-14"
                  aria-expanded="false"
                >
                  account<span className="sub-arrow"></span>
                </a>
                <ul
                  id="sm-1777449377777052-14"
                  role="group"
                  aria-hidden="true"
                  aria-labelledby="sm-1777449377777052-13"
                  aria-expanded="false"
                >
                  <li>
                    <a href="wishlist.html">wishlist</a>
                  </li>
                  <li>
                    <a href="cart.html">cart</a>
                  </li>
                  <li>
                    <a href="dashboard.html">Dashboard</a>
                  </li>
                  <li>
                    <a href="login.html">login</a>
                  </li>
                  <li>
                    <a href="register.html">register</a>
                  </li>
                  <li>
                    <a href="contact.html">contact</a>
                  </li>
                  <li>
                    <a href="forget-pwd.html">forget password</a>
                  </li>
                  <li>
                    <a href="profile.html">profile </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="has-submenu"
                      id="sm-1777449377777052-15"
                      aria-haspopup="true"
                      aria-controls="sm-1777449377777052-16"
                      aria-expanded="false"
                    >
                      checkout<span className="sub-arrow"></span>
                    </a>
                    <ul
                      id="sm-1777449377777052-16"
                      role="group"
                      aria-hidden="true"
                      aria-labelledby="sm-1777449377777052-15"
                      aria-expanded="false"
                    >
                      <li>
                        <a href="checkout.html">checkout 1</a>
                      </li>
                      <li>
                        <a href="checkout2.html">
                          checkout 2<span className="new-tag">new</span>
                        </a>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <a href="about-page.html">about us</a>
              </li>
              <li>
                <a href="search.html">search</a>
              </li>
              <li>
                <a href="typography.html">typography </a>
              </li>
              <li>
                <a href="review.html">review </a>
              </li>
              <li>
                <a href="order-success.html">order success</a>
              </li>
              <li>
                <a href="order-history.html">order history</a>
              </li>
              <li>
                <a href="order-tracking.html">order tracking</a>
              </li>
              <li>
                <a
                  href="#"
                  className="has-submenu"
                  id="sm-1777449377777052-17"
                  aria-haspopup="true"
                  aria-controls="sm-1777449377777052-18"
                  aria-expanded="false"
                >
                  compare<span className="sub-arrow"></span>
                </a>
                <ul
                  id="sm-1777449377777052-18"
                  role="group"
                  aria-hidden="true"
                  aria-labelledby="sm-1777449377777052-17"
                  aria-expanded="false"
                >
                  <li>
                    <a href="compare.html">compare</a>
                  </li>
                  <li>
                    <a href="compare-2.html">compare-2</a>
                  </li>
                </ul>
              </li>
              <li>
                <a href="collection.html">collection</a>
              </li>
              <li>
                <a href="look-book.html">lookbook</a>
              </li>
              <li>
                <a href="404.html">404</a>
              </li>
              <li>
                <a href="coming-soon.html">coming soon </a>
              </li>
              <li>
                <a href="faq.html">FAQ</a>
              </li>
            </ul>
            <span
              className="scroll-up"
              style={{
                top: 'auto',
                left: '0px',
                marginLeft: '-192px',
                width: '188px',
                zIndex: 101,
                marginTop: '-269px',
                visibility: 'hidden',
                display: 'none',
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
                zIndex: 101,
                marginTop: '262px',
                visibility: 'hidden',
              }}
            >
              <span className="scroll-down-arrow"></span>
            </span>
          </li>

          <li>
            <a
              className="dark-menu-item has-submenu"
              href="#"
              id="sm-1777449377777052-19"
              aria-haspopup="true"
              aria-controls="sm-1777449377777052-20"
              aria-expanded="false"
            >
              blog<span className="sub-arrow"></span>
            </a>
            <ul
              id="sm-1777449377777052-20"
              role="group"
              aria-hidden="true"
              aria-labelledby="sm-1777449377777052-19"
              aria-expanded="false"
              className="sm-nowrap"
              style={{
                width: 'auto',
                display: 'none',
                top: 'auto',
                left: '0px',
                marginLeft: '-196px',
                marginTop: '-41px',
                minWidth: '10em',
                maxWidth: '20em',
              }}
            >
              <li>
                <a href="blog(left-sidebar).html">left sidebar</a>
              </li>
              <li>
                <a href="blog(right-sidebar).html">right sidebar</a>
              </li>
              <li>
                <a href="blog(no-sidebar).html">no sidebar</a>
              </li>
              <li>
                <a href="blog-details.html">blog details</a>
              </li>
              <li>
                <a href="blog-creative(left-sidebar).html">
                  creative left sidebar
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default NavMenu

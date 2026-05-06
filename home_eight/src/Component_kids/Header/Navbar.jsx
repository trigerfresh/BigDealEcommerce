import React, { useCallback, useEffect, useRef, useState } from 'react'
import axios from 'axios'
import defaultImg from './download.jfif'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { getUser, setUser } from '../../utils/auth'

const Navbar = () => {
  const [categoryOpen, setCategoryOpen] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [search, setSearch] = useState('')
  const [user, setUserState] = useState(null)
  const [wishlist, setWishlist] = useState([])

  const navigate = useNavigate()

  const { cartItems, setCartItems, fetchCart } = useCart()

  const menuRef = useRef(null)

  useEffect(() => {
    const u = getUser()
    setUserState(u)
  }, [])

  const handleSearch = () => {
    if (!search.trim()) return
    setSuggestions([])
    navigate(`/search?q=${encodeURIComponent(search)}`)
    setSearch('')
  }

  const closeSearch = () => {
    setSearch('')
    setSuggestions([])
    setIsMobileSearchOpen(false)
  }

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!search.trim()) {
        setSuggestions([])
        return
      }

      try {
        const res = await axios.get(
          `http://localhost:2600/api/search?q=${search}`,
        )

        const data = res.data.data || []

        const uniqueSuggestions = Array.from(
          new Map(
            data.map((item) => [item.item_name.toLowerCase(), item]),
          ).values(),
        )

        setSuggestions(uniqueSuggestions)
      } catch (err) {
        console.error(err)
        setSuggestions([])
      }
    }

    const delay = setTimeout(fetchSuggestions, 100) // debounce

    return () => clearTimeout(delay)
  }, [search])

  const fetchWishlist = useCallback(async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setWishlist([])
        return
      }
      const res = await fetch('http://localhost:2600/api/wishlist', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await res.json()
      if (data.success) {
        setWishlist(data.data)
      }
    } catch (err) {
      console.error(err)
    }
  }, [])

  useEffect(() => {
    fetchWishlist()
  }, [fetchWishlist])

  useEffect(() => {
    const handleWishlistUpdate = () => {
      fetchWishlist()
    }

    window.addEventListener('wishlistUpdated', handleWishlistUpdate)

    return () => {
      window.removeEventListener('wishlistUpdated', handleWishlistUpdate)
    }
  }, [fetchWishlist])

  const removeWishlist = async (id) => {
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`http://localhost:2600/api/wishlist/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await res.json()
      if (res.ok) {
        setWishlist((prev) => prev.filter((item) => item.id !== id))
        window.dispatchEvent(new Event('wishlistUpdated'))
      } else {
        console.error('Delete failed: ', data)
      }
    } catch (err) {
      console.error(err)
    }
  }

  const total = wishlist.reduce(
    (sum, item) =>
      sum + Number(item.mrp_price || 0) * Number(item.wishlist_qty || 1),
    0,
  )

  // Cart

  const updateQty = async (item, change) => {
    const stock = Number(item.qty || 0)
    const currentQty = Number(item.quantity || 0)

    if (stock <= 0) {
      alert('Out of stock')
      return
    }

    const newQty = currentQty + change

    if (newQty < 1) return
    if (newQty > stock) {
      alert(`Only ${stock} items available`)
      return
    }

    const token = localStorage.getItem('token')
    const res = await fetch('http://localhost:2600/api/cart/update', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        cart_id: item.cart_id,
        quantity: newQty,
        unit_price: item.mrp_price,
      }),
    })

    if (res.ok) {
      setCartItems((prev) =>
        prev.map((i) =>
          i.cart_id === item.cart_id ? { ...i, quantity: newQty } : i,
        ),
      )
    }
  }

  const removeItem = async (cart_id) => {
    const token = localStorage.getItem('token')
    const res = await fetch(`http://localhost:2600/api/cart/${cart_id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (res.ok) {
      setCartItems((prev) => prev.filter((item) => item.cart_id !== cart_id))
    }
  }

  const cartTotal = (cartItems || []).reduce((sum, item) => {
    const price = Number(item.mrp_price) || 0
    const qty = Number(item.quantity) || 0
    return sum + price * qty
  }, 0)

  const taxAmount = cartTotal * 0.18
  const finalAmount = taxAmount + cartTotal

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

  // Hamburger open
  useEffect(() => {
    const $ = window.$
    if (!$) return

    // --- Search Bar Logic ---
    // $('.searchbar-input').hide()
    // $('.mobile-search').on('click', function () {
    //   $('.searchbar-input').fadeIn().addClass('open')
    // })
    // $('.close-searchbar').on('click', function () {
    //   $('.searchbar-input').fadeOut().removeClass('open')
    // })

    //   // --- Hamburger Sidebar Logic (Main Navigation) ---
    $('.toggle-nav').on('click', function () {
      $('.sm-horizontal').css('right', '0px')
    })
    $('.mobile-back').on('click', function () {
      $('.sm-horizontal').css('right', '-410px')
    })

    return () => {
      $('.mobile-search').off('click')
      $('.close-searchbar').off('click')
      $('.toggle-nav').off('click')
      $('.mobile-back').off('click')
      //     // $('.mobilecat-toggle').off('click')
      //     // $('.back-btn').off('click')
      //     // $('.category-toggle').off('click')
    }
  }, [])

  useEffect(() => {
    const $ = window.$
    if (!$) return

    // // Hide initially
    $('.searchbar-input').hide()

    // // Open search
    $('.mobile-search').on('click', function () {
      $('.searchbar-input').fadeIn()
      $('.searchbar-input').addClass('open')
    })

    // // Close search
    $('.close-searchbar').on('click', function () {
      $('.searchbar-input').fadeOut()
      $('.searchbar-input').removeClass('open')
    })

    // // Cleanup (VERY IMPORTANT)
    return () => {
      $('.mobile-search').off('click')
      $('.close-searchbar').off('click')
    }
  }, [])

  // HAmburger close

  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:2600/api/categories')
        setCategories(response.data.data)
      } catch (err) {
        console.error('Error fetching categories:', err)
      }
    }

    fetchCategories()
  }, [])

  return (
    <div className="category-header-2">
      <div className="custom-container">
        <div className="row">
          <div className="col-12">
            <div className="navbar-menu">
              <div className="logo-block">
                <div className="brand-logo logo-sm-center">
                  <a href="index.html">
                    <img
                      src="../assets/images/kids/logo.png"
                      className="img-fluid  "
                      alt="logo"
                    />
                  </a>
                </div>
              </div>
              <div className="nav-block">
                <div className="nav-left">
                  <nav
                    className="navbar collapsed"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarToggleExternalContent"
                    aria-expanded="false"
                  >
                    <button
                      className="navbar-toggler"
                      type="button"
                      onClick={() => setCategoryOpen(!categoryOpen)}
                    >
                      <span className="navbar-icon">
                        <i className="fa fa-arrow-down"></i>
                      </span>
                    </button>
                    <h5
                      className="mb-0  text-white title-font"
                      onClick={() => setCategoryOpen(!categoryOpen)}
                    >
                      Shop by category
                    </h5>
                  </nav>
                  <div
                    className="nav-desk"
                    style={{
                      // marginRight: '2px',
                      // marginTop: '5px',
                      display: categoryOpen ? 'block' : 'none', // React controls display
                    }}
                  >
                    <ul className="nav-cat title-font">
                      {categories.slice(0, 12).map((cat) => (
                        <li
                          key={cat.id}
                          style={{ listStyle: 'none', marginBottom: '5px' }}
                        >
                          <Link
                            to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '2px',
                              textDecoration: 'none',
                            }}
                          >
                            <img
                              src={cat.image}
                              alt={cat.primary_categories_name}
                              style={{
                                width: '40px',
                                height: '40px',
                                objectFit: 'cover',
                                flexShrink: 0,
                                padding: '5px',
                                border: '1px solid #4444',
                              }}
                              onError={(e) => {
                                e.currentTarget.src = defaultImg // fallback if image fails to load
                              }}
                            />
                            <span
                              style={{
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                fontFamily: '"Balsamiq Sans", cursive',
                                letterSpacing: '0.01em',
                                color: '#444444',
                                fontSize: '13px',
                              }}
                            >
                              {cat.primary_categories_name}
                            </span>
                          </Link>
                        </li>
                      ))}
                      {/* <li>
                        <a className="mor-slide-click">
                          more categories{' '}
                          <i className="fa fa-angle-down pro-down"></i>
                          <i
                            className="fa fa-angle-up pro-up"
                            style={{ display: 'none' }}
                          ></i>
                        </a>
                      </li> */}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="menu-block">
                <nav id="main-nav">
                  <div className="toggle-nav">
                    <i className="fa fa-bars sidebar-bar"></i>
                  </div>
                  <ul
                    id="main-menu"
                    ref={menuRef}
                    className="sm pixelstrap sm-horizontal"
                    data-smartmenus-id="17724231296229912"
                  >
                    <li>
                      <div className="mobile-back text-right">
                        Back
                        <i
                          className="fa fa-angle-right ps-2"
                          aria-hidden="true"
                        ></i>
                      </div>
                    </li>
                    {/* <!--HOME--> */}
                    <li>
                      <a
                        className="dark-menu-item has-submenu"
                        href="#"
                        id="sm-17724231296229912-1"
                        aria-haspopup="true"
                        aria-controls="sm-17724231296229912-2"
                        aria-expanded="false"
                      >
                        Home<span className="sub-arrow"></span>
                      </a>
                      <ul
                        id="sm-17724231296229912-2"
                        role="group"
                        aria-hidden="true"
                        aria-labelledby="sm-17724231296229912-1"
                        aria-expanded="false"
                        className="sm-nowrap"
                        style={{
                          width: 'auto',
                          display: 'none',
                          top: 'auto',
                          left: '0px',
                          marginLeft: '0px',
                          marginTop: '0px',
                          minWidth: '10em',
                          maxWidth: '20em',
                        }}
                      >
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
                          <a href="/home_five">mega store 5</a>
                        </li> */}
                        <li>
                          <a href="/home_five">electronics</a>
                        </li>
                        <li>
                          <a href="/home_vegetables">vegetable</a>
                        </li>
                        <li>
                          <a href="/home_eight">furniture</a>
                        </li>
                        <li>
                          <a href="/home_nine">cosmetic</a>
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
                          <a href="/home_digital">digital marketplace</a>
                        </li>
                      </ul>
                      <span
                        className="scroll-up"
                        style={{
                          top: 'auto',
                          left: '0px',
                          marginLeft: '4px',
                          width: '188px',
                          zIndex: 3,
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
                          marginLeft: '4px',
                          width: '188px',
                          zIndex: 3,
                        }}
                      >
                        <span className="scroll-down-arrow"></span>
                      </span>
                    </li>
                    {/* <!--HOME-END-->
                  <!--SHOP--> */}
                    <li>
                      <a
                        className="dark-menu-item has-submenu"
                        href="#"
                        id="sm-17724231296229912-3"
                        aria-haspopup="true"
                        aria-controls="sm-17724231296229912-4"
                        aria-expanded="false"
                      >
                        shop<span className="sub-arrow"></span>
                      </a>
                      <ul
                        id="sm-17724231296229912-4"
                        role="group"
                        aria-hidden="true"
                        aria-labelledby="sm-17724231296229912-3"
                        aria-expanded="false"
                        className="sm-nowrap"
                        style={{
                          width: 'auto',
                          display: 'none',
                          top: 'auto',
                          left: '0px',
                          marginLeft: '0px',
                          marginTop: '0px',
                          minWidth: '10em',
                          maxWidth: '20em',
                        }}
                      >
                        <li>
                          <a href="category-page(left-sidebar).html">
                            left sidebar
                          </a>
                        </li>
                        <li>
                          <a href="category-page(right-sidebar).html">
                            right sidebar
                          </a>
                        </li>
                        <li>
                          <a href="category-page(no-sidebar).html">
                            no sidebar
                          </a>
                        </li>
                        <li>
                          <a href="category-page(sidebar-popup).html">
                            sidebar popup
                          </a>
                        </li>
                        <li>
                          <a href="category-page(metro).html">metro </a>
                        </li>
                        <li>
                          <a href="category-page(full-width).html">
                            full width{' '}
                          </a>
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
                      <span
                        className="scroll-up"
                        style={{
                          top: 'auto',
                          left: '0px',
                          marginLeft: '4px',
                          width: '188px',
                          zIndex: 2,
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
                          marginLeft: '4px',
                          width: '188px',
                          zIndex: 2,
                        }}
                      >
                        <span className="scroll-down-arrow"></span>
                      </span>
                    </li>
                    {/* <!--SHOP-END-->
                  <!--product-meu start--> */}
                    <li className="mega">
                      <a
                        className="dark-menu-item has-submenu"
                        href="#"
                        id="sm-17724231296229912-5"
                        aria-haspopup="true"
                        aria-controls="sm-17724231296229912-6"
                        aria-expanded="false"
                      >
                        product
                        <span className="sub-arrow"></span>
                      </a>
                      <ul
                        className="mega-menu full-mega-menu  sm-nowrap"
                        id="sm-17724231296229912-6"
                        role="group"
                        aria-hidden="true"
                        aria-labelledby="sm-17724231296229912-5"
                        aria-expanded="false"
                        style={{
                          width: 'auto',
                          display: 'none',
                          top: 'auto',
                          left: '0px',
                          marginLeft: '-312.844px',
                          marginTop: '0px',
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
                                        <a href="product-page(bundle).html">
                                          bundle
                                        </a>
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
                                        <a href="product-page(4-image).html">
                                          4 image{' '}
                                        </a>
                                      </li>
                                      <li>
                                        <a href="product-page(sticky).html">
                                          sticky
                                        </a>
                                      </li>
                                      <li>
                                        <a href="product-page(accordian).html">
                                          accordian
                                        </a>
                                      </li>
                                      <li>
                                        <a href="product-page(360-view).html">
                                          360 view
                                        </a>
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
                                        <a href="element-productbox.html">
                                          product box
                                        </a>
                                      </li>
                                      <li>
                                        <a href="element-product-slider.html">
                                          product slider
                                        </a>
                                      </li>
                                      <li>
                                        <a href="element-no_slider.html">
                                          no slider
                                        </a>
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
                                    src="../assets/images/kids/menu-banner/1.jpg"
                                    alt="menu-banner"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                              <div className="col-lg-6">
                                <div>
                                  <img
                                    src="../assets/images/kids/menu-banner/2.jpg"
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
                          marginLeft: '-308.844px',
                          width: '1102px',
                          zIndex: 2,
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
                          marginLeft: '-308.844px',
                          width: '1102px',
                          zIndex: 2,
                        }}
                      >
                        <span className="scroll-down-arrow"></span>
                      </span>
                    </li>
                    {/* <!--product-meu end-->

                  <!--mega-meu start--> */}
                    <li className="mega">
                      <a
                        className="dark-menu-item has-submenu"
                        href="#"
                        id="sm-17724231296229912-7"
                        aria-haspopup="true"
                        aria-controls="sm-17724231296229912-8"
                        aria-expanded="false"
                      >
                        features<span className="sub-arrow"></span>
                      </a>
                      <ul
                        className="mega-menu full-mega-menu ratio_landscape sm-nowrap"
                        id="sm-17724231296229912-8"
                        role="group"
                        aria-hidden="true"
                        aria-labelledby="sm-17724231296229912-7"
                        aria-expanded="false"
                        style={{
                          width: 'auto',
                          display: 'none',
                          top: 'auto',
                          left: '0px',
                          marginLeft: '-420.927px',
                          marginTop: '0px',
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
                                        <a href="grid-2-col.html">
                                          portfolio grid 2
                                        </a>
                                      </li>
                                      <li>
                                        <a href="grid-3-col.html">
                                          portfolio grid 3
                                        </a>
                                      </li>
                                      <li>
                                        <a href="grid-4-col.html">
                                          portfolio grid 4
                                        </a>
                                      </li>
                                      <li>
                                        <a href="grid-6-col.html">
                                          portfolio grid 6
                                        </a>
                                      </li>
                                      <li>
                                        <a href="masonary-2-grid.html">
                                          mesonary grid 2
                                        </a>
                                      </li>
                                      <li>
                                        <a href="masonary-3-grid.html">
                                          mesonary grid 3
                                        </a>
                                      </li>
                                      <li>
                                        <a href="masonary-4-grid.html">
                                          mesonary grid 4
                                        </a>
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
                                        <a href="layout-5.html">
                                          cart modal popup
                                        </a>
                                      </li>
                                      <li>
                                        <a href="layout-6.html">
                                          qty. counter{' '}
                                        </a>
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
                                        <a href="element-category.html">
                                          category
                                        </a>
                                      </li>
                                      <li>
                                        <a href="element-service.html">
                                          service
                                        </a>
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
                                        <a href="element-counter.html">
                                          counter
                                        </a>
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
                                        <a href="element-testimonial.html">
                                          testimonial
                                        </a>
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
                                        <a href="instagram.html">
                                          element instagram
                                        </a>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                              </div>

                              <div className="col mega-box product ">
                                <div className="mega-img">
                                  <img
                                    src="../assets/images/kids/menu-banner/3.jpg"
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
                          marginLeft: '-416.927px',
                          width: '1102px',
                          zIndex: 2,
                          display: 'none',
                          marginTop: '-211.333px',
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
                          marginLeft: '-416.927px',
                          width: '1102px',
                          zIndex: 2,
                          marginTop: '319.667px',
                          visibility: 'hidden',
                        }}
                      >
                        <span className="scroll-down-arrow"></span>
                      </span>
                    </li>
                    {/* <!--mega-meu end-->

                  <!--pages meu start--> */}
                    <li>
                      <a
                        className="dark-menu-item has-submenu"
                        href="#"
                        id="sm-17724231296229912-9"
                        aria-haspopup="true"
                        aria-controls="sm-17724231296229912-10"
                        aria-expanded="false"
                      >
                        pages<span className="sub-arrow"></span>
                      </a>
                      <ul
                        id="sm-17724231296229912-10"
                        role="group"
                        aria-hidden="true"
                        aria-labelledby="sm-17724231296229912-9"
                        aria-expanded="false"
                        className="sm-nowrap"
                        style={{
                          width: 'auto',
                          display: 'none',
                          top: 'auto',
                          left: '0px',
                          marginLeft: '0px',
                          marginTop: '0px',
                          minWidth: '10em',
                          maxWidth: '20em',
                        }}
                      >
                        <li>
                          <a
                            href="#"
                            className="has-submenu"
                            id="sm-17724231296229912-11"
                            aria-haspopup="true"
                            aria-controls="sm-17724231296229912-12"
                            aria-expanded="false"
                          >
                            invoice<span className="new-tag">new</span>
                            <span className="sub-arrow"></span>
                          </a>
                          <ul
                            id="sm-17724231296229912-12"
                            role="group"
                            aria-hidden="true"
                            aria-labelledby="sm-17724231296229912-11"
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
                            id="sm-17724231296229912-13"
                            aria-haspopup="true"
                            aria-controls="sm-17724231296229912-14"
                            aria-expanded="false"
                          >
                            account<span className="sub-arrow"></span>
                          </a>
                          <ul
                            id="sm-17724231296229912-14"
                            role="group"
                            aria-hidden="true"
                            aria-labelledby="sm-17724231296229912-13"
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
                                id="sm-17724231296229912-15"
                                aria-haspopup="true"
                                aria-controls="sm-17724231296229912-16"
                                aria-expanded="false"
                              >
                                checkout<span className="sub-arrow"></span>
                              </a>
                              <ul
                                id="sm-17724231296229912-16"
                                role="group"
                                aria-hidden="true"
                                aria-labelledby="sm-17724231296229912-15"
                                aria-expanded="false"
                              >
                                <li>
                                  <a href="checkout.html">checkout 1</a>
                                </li>
                                <li>
                                  <a href="checkout2.html">
                                    checkout 2
                                    <span className="new-tag">new</span>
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
                            id="sm-17724231296229912-17"
                            aria-haspopup="true"
                            aria-controls="sm-17724231296229912-18"
                            aria-expanded="false"
                          >
                            compare<span className="sub-arrow"></span>
                          </a>
                          <ul
                            id="sm-17724231296229912-18"
                            role="group"
                            aria-hidden="true"
                            aria-labelledby="sm-17724231296229912-17"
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
                          marginLeft: '4px',
                          width: '188px',
                          zIndex: 3,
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
                          marginLeft: '4px',
                          width: '188px',
                          zIndex: 3,
                        }}
                      >
                        <span className="scroll-down-arrow"></span>
                      </span>
                    </li>
                    {/* <!--product-end end-->

                  <!--blog-meu start--> */}
                    <li>
                      <a
                        className="dark-menu-item has-submenu"
                        href="#"
                        id="sm-17724231296229912-19"
                        aria-haspopup="true"
                        aria-controls="sm-17724231296229912-20"
                        aria-expanded="false"
                      >
                        blog<span className="sub-arrow"></span>
                      </a>
                      <ul
                        id="sm-17724231296229912-20"
                        role="group"
                        aria-hidden="true"
                        aria-labelledby="sm-17724231296229912-19"
                        aria-expanded="false"
                        className="sm-nowrap"
                        style={{
                          width: 'auto',
                          display: 'none',
                          top: 'auto',
                          left: '0px',
                          marginLeft: '0px',
                          marginTop: '0px',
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
                      <span
                        className="scroll-up"
                        style={{
                          top: 'auto',
                          left: '0px',
                          marginLeft: '4px',
                          width: '188px',
                          zIndex: 2,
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
                          marginLeft: '4px',
                          width: '188px',
                          zIndex: 2,
                        }}
                      >
                        <span className="scroll-down-arrow"></span>
                      </span>
                    </li>
                    {/* <!--blog-meu end--> */}
                  </ul>
                </nav>
              </div>
              <div className="icon-block">
                <ul>
                  <li
                    className="mobile-search  p-1"
                    onClick={handleSearch}
                    style={{ cursor: 'pointer' }}
                    // onClick={() => setIsMobileSearchOpen(true)}
                  >
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault() // ✅ IMPORTANT
                        handleSearch()
                      }}
                    >
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        x="0px"
                        y="0px"
                        viewBox="0 0 612.01 612.01"
                        style={{ enableBackground: 'new 0 0 612.01 612.01' }}
                        xmlSpace="preserve"
                      >
                        <g>
                          <g>
                            <g>
                              <path
                                d="M606.209,578.714L448.198,423.228C489.576,378.272,515,318.817,515,253.393C514.98,113.439,399.704,0,257.493,0
                            C115.282,0,0.006,113.439,0.006,253.393s115.276,253.393,257.487,253.393c61.445,0,117.801-21.253,162.068-56.586
                            l158.624,156.099c7.729,7.614,20.277,7.614,28.006,0C613.938,598.686,613.938,586.328,606.209,578.714z M257.493,467.8
                            c-120.326,0-217.869-95.993-217.869-214.407S137.167,38.986,257.493,38.986c120.327,0,217.869,95.993,217.869,214.407
                            S377.82,467.8,257.493,467.8z"
                              ></path>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </a>
                  </li>

                  {/* My Account started */}
                  {/* {!user ? (
                    <li className="mobile-user onhover-dropdown">
                      <Link to="/login">
                        <svg
                          version="1.1"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 512 512"
                          style={{ enableBackground: 'new 0 0 512 512' }}
                        >
                          <g>
                            <g>
                              <path
                                d="M256,0c-74.439,0-135,60.561-135,135s60.561,135,135,135s135-60.561,135-135S330.439,0,256,0z M256,240
                              c-57.897,0-105-47.103-105-105c0-57.897,47.103-105,105-105c57.897,0,105,47.103,105,105C361,192.897,313.897,240,256,240z"
                              />
                            </g>
                          </g>
                          <g>
                            <g>
                              <path
                                d="M297.833,301h-83.667C144.964,301,76.669,332.951,31,401.458V512h450V401.458C435.397,333.05,367.121,301,297.833,301z
                              M451.001,482H451H61v-71.363C96.031,360.683,152.952,331,214.167,331h83.667c61.215,0,118.135,29.683,153.167,79.637V482z"
                              />
                            </g>
                          </g>
                        </svg>
                      </Link>
                    </li>
                  ) : (
                    <Link to="/profile">
                      <img
                        src={
                          user.picture
                            ? `http://localhost:2600/uploads/${user.picture}`
                            : '/assets/img/download.png'
                        }
                        alt="user"
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          cursor: 'pointer',
                          position: 'relative',
                          top: '-10px',
                        }}
                      />
                    </Link>
                  )} */}
                  {/* My Account sidebar started */}
                  <div id="myAccount" className="add_to_cart right account-bar">
                    <Link
                      className="overlay"
                      onClick={() => closeAccount()}
                    ></Link>
                    <div className="cart-inner">
                      <div className="cart_top">
                        <h3>my account</h3>
                        <div className="close-cart">
                          <Link onClick={() => closeAccount()}>
                            <i className="fa fa-times" aria-hidden="true"></i>
                          </Link>
                        </div>
                      </div>
                      <form className="theme-form">
                        <div className="form-group">
                          <label htmlFor="email">Email</label>
                          <input
                            type="text"
                            className="form-control"
                            id="email"
                            placeholder="Email"
                            required=""
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="review">Password</label>
                          <input
                            type="password"
                            className="form-control"
                            id="review"
                            placeholder="Enter your password"
                            required=""
                          />
                        </div>
                        <div className="form-group">
                          <a
                            href="#"
                            className="btn btn-solid btn-md btn-block "
                          >
                            Login
                          </a>
                        </div>
                        <div className="accout-fwd">
                          <a href="forget-pwd.html" className="d-block">
                            <h5>forget password?</h5>
                          </a>
                          <a href="register.html" className="d-block">
                            <h6>
                              you have no account ?<span>signup now</span>
                            </h6>
                          </a>
                        </div>
                      </form>
                    </div>
                  </div>
                  {/* My Account sidebar ended */}
                  {/* My Account ended */}

                  <li className="mobile-setting" onClick={() => openSetting()}>
                    <Link>
                      <svg
                        enableBackground="new 0 0 512 512"
                        viewBox="0 0 512 512"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="m272.066 512h-32.133c-25.989 0-47.134-21.144-47.134-47.133v-10.871c-11.049-3.53-21.784-7.986-32.097-13.323l-7.704 7.704c-18.659 18.682-48.548 18.134-66.665-.007l-22.711-22.71c-18.149-18.129-18.671-48.008.006-66.665l7.698-7.698c-5.337-10.313-9.792-21.046-13.323-32.097h-10.87c-25.988 0-47.133-21.144-47.133-47.133v-32.134c0-25.989 21.145-47.133 47.134-47.133h10.87c3.531-11.05 7.986-21.784 13.323-32.097l-7.704-7.703c-18.666-18.646-18.151-48.528.006-66.665l22.713-22.712c18.159-18.184 48.041-18.638 66.664.006l7.697 7.697c10.313-5.336 21.048-9.792 32.097-13.323v-10.87c0-25.989 21.144-47.133 47.134-47.133h32.133c25.989 0 47.133 21.144 47.133 47.133v10.871c11.049 3.53 21.784 7.986 32.097 13.323l7.704-7.704c18.659-18.682 48.548-18.134 66.665.007l22.711 22.71c18.149 18.129 18.671 48.008-.006 66.665l-7.698 7.698c5.337 10.313 9.792 21.046 13.323 32.097h10.87c25.989 0 47.134 21.144 47.134 47.133v32.134c0 25.989-21.145 47.133-47.134 47.133h-10.87c-3.531 11.05-7.986 21.784-13.323 32.097l7.704 7.704c18.666 18.646 18.151 48.528-.006 66.665l-22.713 22.712c-18.159 18.184-48.041 18.638-66.664-.006l-7.697-7.697c-10.313 5.336-21.048 9.792-32.097 13.323v10.871c0 25.987-21.144 47.131-47.134 47.131zm-106.349-102.83c14.327 8.473 29.747 14.874 45.831 19.025 6.624 1.709 11.252 7.683 11.252 14.524v22.148c0 9.447 7.687 17.133 17.134 17.133h32.133c9.447 0 17.134-7.686 17.134-17.133v-22.148c0-6.841 4.628-12.815 11.252-14.524 16.084-4.151 31.504-10.552 45.831-19.025 5.895-3.486 13.4-2.538 18.243 2.305l15.688 15.689c6.764 6.772 17.626 6.615 24.224.007l22.727-22.726c6.582-6.574 6.802-17.438.006-24.225l-15.695-15.695c-4.842-4.842-5.79-12.348-2.305-18.242 8.473-14.326 14.873-29.746 19.024-45.831 1.71-6.624 7.684-11.251 14.524-11.251h22.147c9.447 0 17.134-7.686 17.134-17.133v-32.134c0-9.447-7.687-17.133-17.134-17.133h-22.147c-6.841 0-12.814-4.628-14.524-11.251-4.151-16.085-10.552-31.505-19.024-45.831-3.485-5.894-2.537-13.4 2.305-18.242l15.689-15.689c6.782-6.774 6.605-17.634.006-24.225l-22.725-22.725c-6.587-6.596-17.451-6.789-24.225-.006l-15.694 15.695c-4.842 4.843-12.35 5.791-18.243 2.305-14.327-8.473-29.747-14.874-45.831-19.025-6.624-1.709-11.252-7.683-11.252-14.524v-22.15c0-9.447-7.687-17.133-17.134-17.133h-32.133c-9.447 0-17.134 7.686-17.134 17.133v22.148c0 6.841-4.628 12.815-11.252 14.524-16.084 4.151-31.504 10.552-45.831 19.025-5.896 3.485-13.401 2.537-18.243-2.305l-15.688-15.689c-6.764-6.772-17.627-6.615-24.224-.007l-22.727 22.726c-6.582 6.574-6.802 17.437-.006 24.225l15.695 15.695c4.842 4.842 5.79 12.348 2.305 18.242-8.473 14.326-14.873 29.746-19.024 45.831-1.71 6.624-7.684 11.251-14.524 11.251h-22.148c-9.447.001-17.134 7.687-17.134 17.134v32.134c0 9.447 7.687 17.133 17.134 17.133h22.147c6.841 0 12.814 4.628 14.524 11.251 4.151 16.085 10.552 31.505 19.024 45.831 3.485 5.894 2.537 13.4-2.305 18.242l-15.689 15.689c-6.782 6.774-6.605 17.634-.006 24.225l22.725 22.725c6.587 6.596 17.451 6.789 24.225.006l15.694-15.695c3.568-3.567 10.991-6.594 18.244-2.304z"></path>
                        <path d="m256 367.4c-61.427 0-111.4-49.974-111.4-111.4s49.973-111.4 111.4-111.4 111.4 49.974 111.4 111.4-49.973 111.4-111.4 111.4zm0-192.8c-44.885 0-81.4 36.516-81.4 81.4s36.516 81.4 81.4 81.4 81.4-36.516 81.4-81.4-36.515-81.4-81.4-81.4z"></path>
                      </svg>
                    </Link>
                  </li>

                  {/* Open setting sidebar started */}

                  <div id="mySetting" className="add_to_cart right">
                    <Link
                      className="overlay"
                      onClick={() => closeSetting()}
                    ></Link>
                    <div className="cart-inner">
                      <div className="cart_top">
                        <h3>my setting</h3>
                        <div className="close-cart">
                          <Link onClick={() => closeSetting()}>
                            <i className="fa fa-times" aria-hidden="true"></i>
                          </Link>
                        </div>
                      </div>
                      <div className="setting-block">
                        <div className="form-group">
                          <select>
                            <option defaultValue="">language</option>
                            <option defaultValue="">english</option>
                            <option defaultValue="">french</option>
                            <option defaultValue="">hindi</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <select>
                            <option defaultValue="">currency</option>
                            <option defaultValue="">uro</option>
                            <option defaultValue="">ruppees</option>
                            <option defaultValue="">piund</option>
                            <option defaultValue="">doller</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Open setting bar ended */}

                  {/* Wishlist started */}
                  <li
                    className="mobile-wishlist item-count"
                    onClick={() => openWishlist()}
                  >
                    <Link>
                      <svg
                        viewBox="0 -28 512.001 512"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="m256 455.515625c-7.289062 0-14.316406-2.640625-19.792969-7.4375-20.683593-18.085937-40.625-35.082031-58.21875-50.074219l-.089843-.078125c-51.582032-43.957031-96.125-81.917969-127.117188-119.3125-34.644531-41.804687-50.78125-81.441406-50.78125-124.742187 0-42.070313 14.425781-80.882813 40.617188-109.292969 26.503906-28.746094 62.871093-44.578125 102.414062-44.578125 29.554688 0 56.621094 9.34375 80.445312 27.769531 12.023438 9.300781 22.921876 20.683594 32.523438 33.960938 9.605469-13.277344 20.5-24.660157 32.527344-33.960938 23.824218-18.425781 50.890625-27.769531 80.445312-27.769531 39.539063 0 75.910156 15.832031 102.414063 44.578125 26.191406 28.410156 40.613281 67.222656 40.613281 109.292969 0 43.300781-16.132812 82.9375-50.777344 124.738281-30.992187 37.398437-75.53125 75.355469-127.105468 119.308594-17.625 15.015625-37.597657 32.039062-58.328126 50.167969-5.472656 4.789062-12.503906 7.429687-19.789062 7.429687zm-112.96875-425.523437c-31.066406 0-59.605469 12.398437-80.367188 34.914062-21.070312 22.855469-32.675781 54.449219-32.675781 88.964844 0 36.417968 13.535157 68.988281 43.882813 105.605468 29.332031 35.394532 72.960937 72.574219 123.476562 115.625l.09375.078126c17.660156 15.050781 37.679688 32.113281 58.515625 50.332031 20.960938-18.253907 41.011719-35.34375 58.707031-50.417969 50.511719-43.050781 94.136719-80.222656 123.46875-115.617188 30.34375-36.617187 43.878907-69.1875 43.878907-105.605468 0-34.515625-11.605469-66.109375-32.675781-88.964844-20.757813-22.515625-49.300782-34.914062-80.363282-34.914062-22.757812 0-43.652344 7.234374-62.101562 21.5-16.441406 12.71875-27.894532 28.796874-34.609375 40.046874-3.453125 5.785157-9.53125 9.238282-16.261719 9.238282s-12.808594-3.453125-16.261719-9.238282c-6.710937-11.25-18.164062-27.328124-34.609375-40.046874-18.449218-14.265626-39.34375-21.5-62.097656-21.5zm0 0"></path>
                      </svg>
                      <div className="cart-item">
                        <div>
                          {wishlist.length} item<span>wishlist</span>
                        </div>
                      </div>
                      <div className="item-count-contain">
                        {wishlist.length}
                      </div>
                    </Link>
                  </li>

                  {/* Wishlist sidebar started */}
                  <div id="wishlist_side" className="add_to_cart right ">
                    <Link
                      className="overlay"
                      onClick={() => closeWishlist()}
                    ></Link>
                    <div className="cart-inner">
                      <div className="cart_top">
                        <h3 style={{ fontFamily: '"Balsamiq Sans", cursive' }}>
                          my wishlist
                        </h3>
                        <div className="close-cart">
                          <Link onClick={() => closeWishlist()}>
                            <i className="fa fa-times" aria-hidden="true"></i>
                          </Link>
                        </div>
                      </div>
                      <div className="cart_media">
                        {!user ? (
                          <div
                            style={{
                              padding: '20px',
                              textAlign: 'center',
                              fontFamily: '"Balsamiq Sans", cursive',
                            }}
                          >
                            <p>You need to login first 🔒</p>
                            <Link to="/login" className="btn btn-solid btn-sm">
                              Login
                            </Link>
                          </div>
                        ) : (
                          // ✅ LOGGED IN
                          <>
                            <ul className="cart_product">
                              {wishlist.length === 0 ? (
                                <li
                                  style={{
                                    padding: '20px',
                                    textAlign: 'center',
                                    fontFamily: '"Balsamiq Sans", cursive',
                                  }}
                                >
                                  Wishlist empty 😢
                                </li>
                              ) : (
                                wishlist.map((item) => (
                                  <li key={item.id}>
                                    <div className="media">
                                      <a href="#">
                                        <img
                                          alt="product"
                                          className="me-3 border"
                                          src={item.image1 || defaultImg}
                                          style={{
                                            width: '70px',
                                            height: '70px',
                                            objectFit: 'cover',
                                          }}
                                          onError={(e) => {
                                            e.currentTarget.src = defaultImg
                                          }}
                                        />
                                      </a>

                                      <div className="media-body">
                                        <h4
                                          style={{
                                            fontFamily:
                                              '"Balsamiq Sans", cursive',
                                          }}
                                        >
                                          {item.item_name
                                            .split(' ')
                                            .slice(0, 2)
                                            .join(' ')}
                                        </h4>
                                        <h6
                                          style={{
                                            fontFamily:
                                              '"Balsamiq Sans", cursive',
                                          }}
                                        >
                                          ₹{item.mrp_price}
                                        </h6>

                                        <div className="addit-box">
                                          {/* <div className="qty-box">
                                                    <input
                                                      className="qty-adj form-control"
                                                      value={item.wishlist_qty}
                                                      readOnly
                                                    />
                                                  </div> */}

                                          <div className="pro-add">
                                            <button
                                              onClick={() =>
                                                removeWishlist(item.id)
                                              }
                                              style={{
                                                background: 'none',
                                                border: 'none',
                                              }}
                                            >
                                              <i className="fa fa-trash"></i>
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </li>
                                ))
                              )}
                            </ul>

                            {/* ✅ TOTALS */}
                            <ul className="cart_total">
                              <li
                                style={{
                                  fontFamily: '"Balsamiq Sans", cursive',
                                }}
                              >
                                subtotal : <span>₹{total}</span>
                              </li>
                              <li
                                style={{
                                  fontFamily: '"Balsamiq Sans", cursive',
                                }}
                              >
                                shipping <span>free</span>
                              </li>
                              <li
                                style={{
                                  fontFamily: '"Balsamiq Sans", cursive',
                                }}
                              >
                                taxes <span>₹{taxAmount}</span>
                              </li>
                              <li
                                style={{
                                  fontFamily: '"Balsamiq Sans", cursive',
                                }}
                              >
                                <div className="total">
                                  total <span>₹{finalAmount}</span>
                                </div>
                              </li>

                              <li>
                                <div className="buttons">
                                  <Link
                                    to="/wishlistPage"
                                    className="btn btn-solid btn-block btn-md "
                                    style={{
                                      fontFamily: '"Balsamiq Sans", cursive',
                                      paddingLeft: '60px',
                                    }}
                                  >
                                    view Wishlist
                                  </Link>
                                </div>
                              </li>
                            </ul>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* Wishlist sidebar ended */}

                  <li
                    className="mobile-cart item-count"
                    onClick={() => openCart()}
                  >
                    <Link>
                      <svg
                        enableBackground="new 0 0 512 512"
                        viewBox="0 0 512 512"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g>
                          <path d="m497 401.667c-415.684 0-397.149.077-397.175-.139-4.556-36.483-4.373-34.149-4.076-34.193 199.47-1.037-277.492.065 368.071.065 26.896 0 47.18-20.377 47.18-47.4v-203.25c0-19.7-16.025-35.755-35.725-35.79l-124.179-.214v-31.746c0-17.645-14.355-32-32-32h-29.972c-17.64 0-31.99 14.351-31.99 31.99v31.594l-133.21-.232-9.985-54.992c-2.667-14.694-15.443-25.36-30.378-25.36h-68.561c-8.284 0-15 6.716-15 15s6.716 15 15 15c72.595 0 69.219-.399 69.422.719 16.275 89.632 5.917 26.988 49.58 306.416l-38.389.2c-18.027.069-32.06 15.893-29.81 33.899l4.252 34.016c1.883 15.06 14.748 26.417 29.925 26.417h26.62c-18.8 36.504 7.827 80.333 49.067 80.333 41.221 0 67.876-43.813 49.067-80.333h142.866c-18.801 36.504 7.827 80.333 49.067 80.333 41.22 0 67.875-43.811 49.066-80.333h31.267c8.284 0 15-6.716 15-15s-6.716-15-15-15zm-209.865-352.677c0-1.097.893-1.99 1.99-1.99h29.972c1.103 0 2 .897 2 2v111c0 8.284 6.716 15 15 15h22.276l-46.75 46.779c-4.149 4.151-10.866 4.151-15.015 0l-46.751-46.779h22.277c8.284 0 15-6.716 15-15v-111.01zm-30 61.594v34.416h-25.039c-20.126 0-30.252 24.394-16.014 38.644l59.308 59.342c15.874 15.883 41.576 15.885 57.452 0l59.307-59.342c14.229-14.237 4.13-38.644-16.013-38.644h-25.039v-34.254l124.127.214c3.186.005 5.776 2.603 5.776 5.79v203.25c0 10.407-6.904 17.4-17.18 17.4h-299.412l-35.477-227.039zm-56.302 346.249c0 13.877-11.29 25.167-25.167 25.167s-25.166-11.29-25.166-25.167 11.29-25.167 25.167-25.167 25.166 11.291 25.166 25.167zm241 0c0 13.877-11.289 25.167-25.166 25.167s-25.167-11.29-25.167-25.167 11.29-25.167 25.167-25.167 25.166 11.291 25.166 25.167z"></path>
                        </g>
                      </svg>
                    </Link>
                    <div className="item-count-contain">{cartItems.length}</div>
                  </li>
                </ul>
              </div>
              <div className="category-right">
                <div className="contact-block">
                  <div>
                    <i className="fa fa-volume-control-phone"></i>
                    <span>
                      call us<span>123-456-76890</span>
                    </span>
                  </div>
                </div>
                <div className="btn-group">
                  <div
                    className="gift-block"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <div className="grif-icon">
                      <i className="icon-gift"></i>
                    </div>
                    <div className="gift-offer">
                      <p>gift box</p>
                      <span>Festivel Offer</span>
                    </div>
                  </div>
                  <div
                    className="dropdown-menu gift-dropdown"
                    style={{ margin: '0px' }}
                  >
                    <div className="media">
                      <div className="me-3">
                        <img
                          src="../assets/images/icon/1.png"
                          alt="Generic placeholder image"
                        />
                      </div>
                      <div className="media-body">
                        <h5 className="mt-0">Billion Days</h5>
                        <p>
                          <img
                            src="../assets/images/icon/currency.png"
                            className="cash"
                            alt="curancy"
                          />{' '}
                          Flat Rs. 270 Rewards
                        </p>
                      </div>
                    </div>
                    <div className="media">
                      <div className="me-3">
                        <img
                          src="../assets/images/icon/2.png"
                          alt="Generic placeholder image"
                          className="gift-bloc"
                        />
                      </div>
                      <div className="media-body">
                        <h5 className="mt-0">Fashion Discount</h5>
                        <p>
                          <img
                            src="../assets/images/icon/fire.png"
                            className="fire"
                            alt="fire"
                          />
                          Extra 10% off (upto Rs. 10,000*){' '}
                        </p>
                      </div>
                    </div>
                    <div className="media">
                      <div className="me-3">
                        <img
                          src="../assets/images/icon/3.png"
                          alt="Generic placeholder image"
                        />
                      </div>
                      <div className="media-body">
                        <h5 className="mt-0">75% off Store</h5>
                        <p>No coupon code is required.</p>
                      </div>
                    </div>
                    <div className="media">
                      <div className="me-3">
                        <img
                          src="../assets/images/icon/6.png"
                          alt="Generic placeholder image"
                        />
                      </div>
                      <div className="media-body">
                        <h5 className="mt-0">Upto 50% off</h5>
                        <p>Buy popular phones under Rs.20.</p>
                      </div>
                    </div>
                    <div className="media">
                      <div className="me-3">
                        <img
                          src="../assets/images/icon/5.png"
                          alt="Generic placeholder image"
                        />
                      </div>
                      <div className="media-body">
                        <h5 className="mt-0">Beauty store</h5>
                        <p>
                          <img
                            src="../assets/images/icon/currency.png"
                            className="cash"
                            alt="curancy"
                          />{' '}
                          Flat Rs. 270 Rewards
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="searchbar-input">
        <div className="input-group">
          <span className="input-group-text">
            <svg
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              x="0px"
              y="0px"
              width="28.931px"
              height="28.932px"
              viewBox="0 0 28.931 28.932"
              style={{ enableBackground: 'new 0 0 28.931 28.932' }}
              xmlSpace="preserve"
            >
              <g>
                <path d="M28.344,25.518l-6.114-6.115c1.486-2.067,2.303-4.537,2.303-7.137c0-3.275-1.275-6.355-3.594-8.672C18.625,1.278,15.543,0,12.266,0C8.99,0,5.909,1.275,3.593,3.594C1.277,5.909,0.001,8.99,0.001,12.266c0,3.276,1.275,6.356,3.592,8.674c2.316,2.316,5.396,3.594,8.673,3.594c2.599,0,5.067-0.813,7.136-2.303l6.114,6.115c0.392,0.391,0.902,0.586,1.414,0.586c0.513,0,1.024-0.195,1.414-0.586C29.125,27.564,29.125,26.299,28.344,25.518z M6.422,18.111c-1.562-1.562-2.421-3.639-2.421-5.846S4.86,7.983,6.422,6.421c1.561-1.562,3.636-2.422,5.844-2.422s4.284,0.86,5.845,2.422c1.562,1.562,2.422,3.638,2.422,5.845s-0.859,4.283-2.422,5.846c-1.562,1.562-3.636,2.42-5.845,2.42S7.981,19.672,6.422,18.111z"></path>
              </g>
            </svg>
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="search your product"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSearch()
              }
            }}
          />
          <span
            className="input-group-text close-searchbar"
            onClick={closeSearch}
            style={{ cursor: 'pointer' }}
          >
            <svg viewBox="0 0 329.26933 329" xmlns="http://www.w3.org/2000/svg">
              <path d="m194.800781 164.769531 128.210938-128.214843c8.34375-8.339844 8.34375-21.824219 0-30.164063-8.339844-8.339844-21.824219-8.339844-30.164063 0l-128.214844 128.214844-128.210937-128.214844c-8.34375-8.339844-21.824219-8.339844-30.164063 0-8.34375 8.339844-8.34375 21.824219 0 30.164063l128.210938 128.214843-128.210938 128.214844c-8.34375 8.339844-8.34375 21.824219 0 30.164063 4.15625 4.160156 9.621094 6.25 15.082032 6.25 5.460937 0 10.921875-2.089844 15.082031-6.25l128.210937-128.214844 128.214844 128.214844c4.160156 4.160156 9.621094 6.25 15.082032 6.25 5.460937 0 10.921874-2.089844 15.082031-6.25 8.34375-8.339844 8.34375-21.824219 0-30.164063zm0 0"></path>
            </svg>
          </span>
        </div>
      </div> */}

      {/* Add to cart sidebar start */}
      <div id="cart_side" className="add_to_cart right ">
        <Link className="overlay" onClick={() => closeCart()}></Link>
        <div className="cart-inner">
          <div className="cart_top">
            <h3>my cart</h3>
            <div className="close-cart">
              <Link onClick={() => closeCart()}>
                <i className="fa fa-times" aria-hidden="true"></i>
              </Link>
            </div>
          </div>
          <div className="cart_media">
            {!user ? (
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <p>You need to login first 🔒</p>
                <Link to="/login">Login</Link>
              </div>
            ) : (
              <>
                <ul className="cart_product">
                  {cartItems.length === 0 ? (
                    <p style={{ padding: '10px' }}>Cart is empty</p>
                  ) : (
                    <li>
                      {cartItems.map((item) => (
                        <li>
                          <div className="media">
                            <a href="#">
                              <img
                                alt="megastore1"
                                className="me-3 border"
                                src={item.image1 || defaultImg}
                                onError={(e) => {
                                  e.currentTarget.src = defaultImg
                                }}
                              />
                            </a>

                            <div className="media-body">
                              <a href="#">
                                <h4
                                  style={{
                                    fontFamily: '"Balsamiq Sans", cursive',
                                  }}
                                >
                                  {(item.item_name || ' ')
                                    .split(' ')
                                    .slice(0, 2)
                                    .join(' ')}
                                </h4>
                              </a>
                              <h6
                                style={{
                                  fontFamily: '"Balsamiq Sans", cursive',
                                }}
                              >
                                ₹{item.mrp_price} <span>₹{item.mrp_price}</span>
                              </h6>
                              {Number(item.qty) <= 0 && (
                                <p
                                  style={{
                                    color: 'red',
                                    fontWeight: 'bold',
                                    fontFamily: '"Balsamiq Sans", cursive',
                                  }}
                                >
                                  Out of Stock
                                </p>
                              )}

                              <div className="addit-box">
                                <div className="qty-box">
                                  <div className="input-group">
                                    <button
                                      className="qty-minus"
                                      onClick={() => updateQty(item, -1)}
                                      disabled={item.quantity <= 1}
                                    ></button>
                                    <input
                                      className="qty-adj form-control"
                                      type="number"
                                      defaultValue="1"
                                      value={item.quantity || item.qty || 0}
                                      readOnly
                                    />
                                    <button
                                      className="qty-plus"
                                      onClick={() => updateQty(item, 1)}
                                      disabled={
                                        item.quantity >=
                                          Number(item.qty || 0) ||
                                        Number(item.qty) <= 0
                                      }
                                      title={
                                        Number(item.qty) <= 0
                                          ? 'Out of Stock'
                                          : item.quantity >= Number(item.qty)
                                            ? 'Stock limit reached'
                                            : ''
                                      }
                                    ></button>
                                  </div>
                                </div>
                                <div className="pro-add">
                                  <a
                                    href="#"
                                    data-bs-toggle="modal"
                                    data-bs-target="#edit-product"
                                  >
                                    <i data-feather="edit"></i>
                                  </a>
                                  <button
                                    style={{
                                      height: '30px',
                                      border: 'none',
                                      background: 'transparent',
                                    }}
                                    onClick={() => removeItem(item.cart_id)}
                                  >
                                    🗑
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </li>
                  )}
                </ul>

                <ul className="cart_total">
                  <li
                    style={{
                      fontFamily: '"Balsamiq Sans", cursive',
                    }}
                  >
                    subtotal : <span>₹{cartTotal}</span>
                  </li>
                  <li
                    style={{
                      fontFamily: '"Balsamiq Sans", cursive',
                    }}
                  >
                    shpping <span>free</span>
                  </li>
                  <li
                    style={{
                      fontFamily: '"Balsamiq Sans", cursive',
                    }}
                  >
                    taxes <span>₹{taxAmount}</span>
                  </li>
                  <li
                    style={{
                      fontFamily: '"Balsamiq Sans", cursive',
                    }}
                  >
                    <div className="total">
                      total<span>₹{finalAmount}</span>
                    </div>
                  </li>
                  <li>
                    <div className="buttons">
                      <Link
                        to="/cartPage"
                        className="btn btn-solid btn-sm"
                        style={{
                          fontFamily: '"Balsamiq Sans", cursive',
                          fontSize: '18px',
                        }}
                      >
                        cart
                      </Link>
                      <Link
                        to="/checkout"
                        className="btn btn-solid btn-sm"
                        style={{
                          fontFamily: '"Balsamiq Sans", cursive',
                          fontSize: '18px',
                        }}
                      >
                        checkout
                      </Link>
                    </div>
                  </li>
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Add to cart sidebar end */}

      {suggestions.length > 0 && (
        <div
          className="suggestion-box"
          style={{
            position: 'absolute',
            background: 'white',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            left: '0%',
            // top: '5%',
            border: '1px solid #ddd',
            zIndex: 999,
            marginTop: '5px',
          }}
        >
          {suggestions.map((item) => (
            <div
              key={item.productid}
              onClick={() => {
                setSearch('')
                setSuggestions([])
                navigate(`/search?q=${encodeURIComponent(item.item_name)}`)
              }}
              style={{ cursor: 'pointer', padding: '5px' }}
            >
              {item.item_name}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Navbar

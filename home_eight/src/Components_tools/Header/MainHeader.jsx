import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { getUser, setUser, logout } from '../../utils/auth'
import axios from 'axios'
import download from './download.jfif'

const MainHeader = ({ toggleCategory }) => {
  const [user, setUserState] = useState(null)
  const [search, setSearch] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const navigate = useNavigate()

  const [searchMain, setSearchMain] = useState('')
  const [suggestionsMain, setSuggestionsMain] = useState([])

  const [searchSticky, setSearchSticky] = useState('')
  const [suggestionsSticky, setSuggestionsSticky] = useState([])

  const [isCategoryOpen, setIsCategoryOpen] = useState(false)
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [contactData, setContactData] = useState([])

  const { cartItems, setCartItems, fetchCart } = useCart()

  useEffect(() => {
    axios
      .get('http://localhost:2600/api/footer')
      .then((res) => {
        setContactData(res.data?.data || [])
      })
      .catch((err) => {
        console.error('Error fetching data : ', err)
      })
  })

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/categories')
        const data = await res.json()
        setCategories(data.data)
      } catch (err) {
        console.error('Error fetching categories:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchCategories()
  }, [])

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!searchMain.trim()) {
        setSuggestionsMain([])
        return
      }

      const res = await axios.get(
        `http://localhost:2600/api/search?q=${searchMain}`,
      )
      const data = res.data.data || []

      const uniqueSuggestions = Array.from(
        new Map(
          data.map((item) => [item.item_name.toLowerCase(), item]),
        ).values(),
      )
      setSuggestionsMain(uniqueSuggestions || [])
    }

    const delay = setTimeout(fetchSuggestions, 100)
    return () => clearTimeout(delay)
  }, [searchMain])

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!searchSticky.trim()) {
        setSuggestionsSticky([])
        return
      }

      const res = await axios.get(
        `http://localhost:2600/api/search?q=${searchSticky}`,
      )
      const data = res.data.data || []

      const uniqueSuggestions = Array.from(
        new Map(
          data.map((item) => [item.item_name.toLowerCase(), item]),
        ).values(),
      )
      setSuggestionsSticky(uniqueSuggestions || [])
    }

    const delay = setTimeout(fetchSuggestions, 100)
    return () => clearTimeout(delay)
  }, [searchSticky])

  const handleSearch = () => {
    if (!search.trim()) return

    setSuggestions([])
    navigate(`/search?q=${encodeURIComponent(search)}`)
    setSearch('')
  }

  const closeSearch = () => {
    setSearch('')
    setSuggestions([])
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
        setSuggestions(uniqueSuggestions || [])
      } catch (err) {
        console.error(err)
        setSuggestions([])
      }
    }

    const delay = setTimeout(fetchSuggestions, 100) // debounce

    return () => clearTimeout(delay)
  }, [search])

  // ✅ Load user from localStorage
  useEffect(() => {
    const u = getUser()
    setUserState(u)
  }, [])

  const handleLogout = () => {
    logout()
    setUser(null)
    setCartItems([])
  }

  const updateQty = async (item, change) => {
    const stock = Number(item.qty || 0) // ✅ correct field
    const currentQty = Number(item.quantity || 0)

    // ❌ OUT OF STOCK
    if (stock <= 0) {
      alert('Out of stock')
      return
    }

    const newQty = currentQty + change

    // ❌ minimum limit
    if (newQty < 1) return

    // ❌ maximum limit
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
      // ✅ remove from UI instantly
      setCartItems((prev) => prev.filter((item) => item.cart_id !== cart_id))
    }
  }

  // Ensure cartItems is always an array
  const total = (cartItems || []).reduce((sum, item) => {
    const price = Number(item.mrp_price) || 0
    const qty = Number(item.quantity) || 0
    return sum + price * qty
  }, 0)

  const tax = total * 0.18
  const finalTotal = tax + total

  const openSetting = (e) => {
    e.preventDefault()
    if (typeof window.openSetting === 'function') {
      window.openSetting()
    }
  }

  const closeSetting = (e) => {
    e.preventDefault()
    if (typeof window.closeSetting === 'function') {
      window.closeSetting()
    }
  }

  const openCart = (e) => {
    e.preventDefault()
    if (typeof window.openCart === 'function') {
      window.openCart()
    }
  }

  const closeCart = (e) => {
    e.preventDefault()
    if (typeof window.closeCart === 'function') {
      window.closeCart()
    }
  }

  //Hamburger menu
  // useEffect(() => {
  //   const $ = window.$
  //   if (!$) return

  //   // 1. Initial State: Ensure the mobile menu starts closed on small screens
  //   // If the menu is meant to be a popup/sidebar on mobile, remove 'show' via JS if needed
  //   if ($(window).width() < 991) {
  //     $('.collapse-category').removeClass('show')
  //   }

  //   // --- Hamburger Sidebar Logic (Main Navigation) ---
  //   $('.toggle-nav').on('click', function () {
  //     $('.sm-horizontal').css('right', '0px')
  //   })
  //   $('.mobile-back').on('click', function () {
  //     $('.sm-horizontal').css('right', '-410px')
  //   })

  //   $(document).on('click', '.mobilecat-toggle', function (e) {
  //     e.preventDefault()
  //     e.stopPropagation()
  //     $('.collapse-category').toggleClass('show')
  //   })

  //   $(document).on('click', '.back-btn', function (e) {
  //     e.preventDefault()
  //     $('.collapse-category').removeClass('show')
  //   })

  //   // --- Desktop Category Toggle ---
  //   $('.category-toggle').on('click', function () {
  //     // Toggle the slide effect for desktop view
  //     $('.collapse-category').slideToggle('slow')
  //   })

  //   return () => {
  //     $('.toggle-nav').off('click')
  //     $('.mobile-back').off('click')
  //     $(document).off('click', '.mobilecat-toggle')
  //     $(document).off('click', '.back-btn')
  //     // $('.mobilecat-toggle').off('click')
  //     // $('.back-btn').off('click')
  //     // $('.category-toggle').off('click')
  //   }
  // }, [])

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

  return (
    <>
      <div className="header7">
        {/* layout-header1 */}
        <div className="custom-container">
          <div className="row">
            <div className="col-12">
              <div className="header-contain">
                {/* Shop by category started */}

                {/* Shop by category ended */}
                <div className="logo-block">
                  <div
                    className="mobilecat-toggle "
                    onClick={toggleCategory}
                    style={{ cursor: 'pointer' }}
                  >
                    {' '}
                    <i className="fa fa-bars sidebar-bar"></i>{' '}
                  </div>
                  <div className="brand-logo logo-sm-center">
                    {' '}
                    <a href="#">
                      {' '}
                      <img
                        src={contactData[0]?.site_logo}
                        className="img-fluid  "
                        alt="logo"
                      />
                    </a>
                  </div>
                </div>

                <div className="header-search ajax-search the-basics">
                  <div className="input-group">
                    <div className="input-group-text">
                      <select
                        style={{
                          fontFamily: "'PT Sans', sans-serif",
                          fontSize: '15px',
                        }}
                      >
                        <option>all category</option>
                        <option>hand tools</option>
                        <option>kitchen</option>
                        <option>baby products</option>
                        <option>Gardening Tools</option>
                        <option>Fireplace tools</option>
                        <option>Gutter cleaning</option>
                      </select>
                    </div>

                    <span
                      className="twitter-typeahead"
                      style={{ position: 'relative', display: 'inline-block' }}
                    >
                      <input
                        type="search"
                        className="form-control typeahead tt-hint"
                        readOnly
                        autoComplete="off"
                        spellCheck="false"
                        tabIndex={-1}
                        dir="ltr"
                        style={{
                          position: 'absolute',
                          top: '0px',
                          left: '0px',
                          borderColor: 'transparent',
                          boxShadow: 'none',
                          opacity: 1,
                          background:
                            'none 0% 0% / auto repeat scroll padding-box padding-box rgb(255, 255, 255)',
                        }}
                      />
                      <input
                        type="search"
                        className="form-control typeahead tt-input"
                        placeholder="Search a Product"
                        // autoComplete="off"
                        // spellCheck="false"
                        // dir="auto"
                        style={{
                          position: 'relative',
                          verticalAlign: 'top',
                          backgroundColor: 'transparent',
                        }}
                        value={searchSticky}
                        onChange={(e) => setSearchSticky(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSearch()
                        }}
                      />
                      {suggestionsSticky.length > 0 && (
                        <div
                          className="suggestion-box"
                          style={{
                            position: 'absolute',
                            background: '#fff',
                            width: '100%', // ✅ full width
                            left: 0, // ✅ align properly
                            top: '100%', // input ke niche
                            border: '1px solid #ddd',
                            zIndex: 9999,
                            maxHeight: '300px',
                            overflowY: 'auto',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                          }}
                        >
                          {suggestionsSticky.map((item) => (
                            <div
                              key={item.productid}
                              onClick={() => {
                                setSearch('')
                                setSuggestions([])
                                navigate(
                                  `/search?q=${encodeURIComponent(item.item_name)}`,
                                )
                              }}
                              style={{
                                padding: '10px',
                                cursor: 'pointer',
                                borderBottom: '1px solid #eee',
                              }}
                            >
                              {item.item_name}
                            </div>
                          ))}
                        </div>
                      )}
                      <pre
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          visibility: 'hidden',
                          whiteSpace: 'pre',
                          fontFamily: '"PT Sans", sans-serif',
                          fontSize: '16px',
                          fontStyle: 'normal',
                          fontVariant: 'normal',
                          fontWeight: 400,
                          wordSpacing: '0px',
                          letterSpacing: '0.8px',
                          textIndent: '0px',
                          textRendering: 'auto',
                          textTransform: 'capitalize',
                        }}
                      ></pre>
                      <div
                        className="tt-menu"
                        style={{
                          position: 'absolute',
                          top: '100%',
                          left: '0px',
                          zIndex: 100,
                          display: 'none',
                        }}
                      >
                        <div className="tt-dataset tt-dataset-states"></div>
                      </div>
                    </span>

                    <div
                      className="input-group-text"
                      style={{ cursor: 'pointer' }}
                      onClick={handleSearch}
                    >
                      <i className="fa fa-search"></i>
                    </div>
                  </div>
                </div>

                <div className="icon-block">
                  <ul className="theme-color">
                    <li
                      className="mobile-search icon-md-block"
                      onClick={handleSearch}
                      style={{ cursor: 'pointer' }}
                    >
                      <svg
                        style={{ enableBackground: 'new 0 0 512 512' }}
                        viewBox="0 0 512.002 512.002"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g>
                          <path d="m495.594 416.408-134.086-134.095c14.685-27.49 22.492-58.333 22.492-90.312 0-50.518-19.461-98.217-54.8-134.31-35.283-36.036-82.45-56.505-132.808-57.636-1.46-.033-2.92-.054-4.392-.054-105.869 0-192 86.131-192 192s86.131 192 192 192c1.459 0 2.93-.021 4.377-.054 30.456-.68 59.739-8.444 85.936-22.436l134.085 134.075c10.57 10.584 24.634 16.414 39.601 16.414s29.031-5.83 39.589-16.403c10.584-10.577 16.413-24.639 16.413-39.597s-5.827-29.019-16.407-39.592zm-299.932-64.453c-1.211.027-2.441.046-3.662.046-88.224 0-160-71.776-160-160s71.776-160 160-160c1.229 0 2.449.019 3.671.046 86.2 1.935 156.329 73.69 156.329 159.954 0 86.274-70.133 158.029-156.338 159.954z"></path>
                          <path d="m192 320.001c-70.58 0-128-57.42-128-128s57.42-128 128-128 128 57.42 128 128-57.42 128-128 128z"></path>
                        </g>
                      </svg>
                    </li>

                    {!user && (
                      <li
                        className="mobile-user icon-desk-none"
                        onClick={() => openAccount()}
                      >
                        <svg viewBox="0 0 512 512">
                          {/* Your SVG path here */}
                        </svg>
                      </li>
                    )}

                    <li className="mobile-setting" onClick={openSetting}>
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        x="0px"
                        y="0px"
                        viewBox="0 0 512 512"
                        style={{ enableBackground: 'new 0 0 512.002 512.002' }}
                        xmlSpace="preserve"
                      >
                        <g>
                          <g>
                            <path
                              d="M500.6,212.6l-59.9-14.7c-3.3-10.5-7.5-20.7-12.6-30.6l30.6-51c3.6-6,2.7-13.5-2.1-18.3L414,55.4
                                       c-4.8-4.8-12.3-5.7-18.3-2.1l-51,30.6c-9.9-5.1-20.1-9.3-30.6-12.6l-14.4-59.9C297.9,4.8,291.9,0,285,0h-60
                                       c-6.9,0-12.9,4.8-14.7,11.4l-14.4,59.9c-10.5,3.3-20.7,7.5-30.6,12.6l-51-30.6c-6-3.6-13.5-2.7-18.3,2.1L53.4,98
                                       c-4.8,4.8-5.7,12.3-2.1,18.3l30.6,51c-5.1,9.9-9.3,20.1-12.6,30.6l-57.9,14.7C4.8,214.1,0,220.1,0,227v60
                                       c0,6.9,4.8,12.9,11.4,14.4l57.9,14.7c3.3,10.5,7.5,20.7,12.6,30.6l-30.6,51c-3.6,6-2.7,13.5,2.1,18.3L96,458.6
                                       c4.8,4.8,12.3,5.7,18.3,2.1l51-30.6c9.9,5.1,20.1,9.3,30.6,12.6l14.4,57.9c1.8,6.6,7.8,11.4,14.7,11.4h60
                                       c6.9,0,12.9-4.8,14.7-11.4l14.4-57.9c10.5-3.3,20.7-7.5,30.6-12.6l51,30.6c6,3.6,13.5,2.7,18.3-2.1l42.6-42.6
                                       c4.8-4.8,5.7-12.3,2.1-18.3l-30.6-51c5.1-9.9,9.3-20.1,12.6-30.6l59.9-14.7c6.6-1.5,11.4-7.5,11.4-14.4v-60
                                       C512,220.1,507.2,214.1,500.6,212.6z
                                       M255,332c-41.4,0-75-33.6-75-75c0-41.4,33.6-75,75-75c41.4,0,75,33.6,75,75
                                       C330,298.4,296.4,332,255,332z"
                            />
                          </g>
                        </g>
                      </svg>
                    </li>

                    {/* settings modal */}
                    <div id="mySetting" className="add_to_cart right">
                      <Link className="overlay" onClick={closeSetting}></Link>
                      <div className="cart-inner">
                        <div className="cart_top">
                          <h3 style={{ fontFamily: "'PT Sans', sans-serif" }}>
                            my setting
                          </h3>
                          <div className="close-cart">
                            <Link onClick={closeSetting}>
                              <i className="fa fa-times" aria-hidden="true"></i>
                            </Link>
                          </div>
                        </div>
                        <div className="setting-block">
                          <div className="form-group">
                            <select
                              style={{
                                fontFamily: "'PT Sans', sans-serif",
                                fontSize: '15px',
                              }}
                            >
                              <option value="">language</option>
                              <option value="">english</option>
                              <option value="">french</option>
                              <option value="">hindi</option>
                            </select>
                          </div>
                          <div className="form-group">
                            <select
                              style={{
                                fontFamily: "'PT Sans', sans-serif",
                                fontSize: '15px',
                              }}
                            >
                              <option value="">currency</option>
                              <option value="">uro</option>
                              <option value="">ruppees</option>
                              <option value="">piund</option>
                              <option value="">doller</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* setting modal end */}

                    {/* Wishlist modal open */}
                    <div id="wishlist_side" className="add_to_cart right">
                      {/* Overlay */}
                      <div
                        className="overlay"
                        onClick={(e) => {
                          e.preventDefault()
                          window.closeWishlist()
                        }}
                      ></div>

                      <div className="cart-inner">
                        <div className="cart_top">
                          <h3>my wishlist</h3>

                          <div className="close-cart">
                            <Link
                              onClick={(e) => {
                                e.preventDefault()
                                closeWishlist()
                              }}
                            ></Link>
                          </div>
                        </div>

                        <div className="cart_media">
                          {!user ? (
                            // ❌ NOT LOGGED IN
                            <div className="text-center p-4">
                              <h5>Please Login First 🔐</h5>
                              <Link
                                to="/login"
                                className="btn btn-solid btn-md mt-3"
                              >
                                Login
                              </Link>
                            </div>
                          ) : (
                            // ✅ LOGGED IN → SHOW WISHLIST (currently cartItems use ho raha hai)
                            <>
                              <ul className="cart_product">
                                {(cartItems || []).map((item) => (
                                  <li key={item.cart_id}>
                                    <div className="media">
                                      <img
                                        alt="product"
                                        className="me-3"
                                        src={
                                          item.product_image ||
                                          '../assets/images/layout-5/product/1.jpg'
                                        }
                                      />

                                      <div className="media-body">
                                        <h4>Product #{item.product_desc_id}</h4>
                                        <h6>
                                          ₹{item.unit_price} × {item.quantity}
                                        </h6>

                                        <div className="addit-box">
                                          {/* Quantity Control */}
                                          <div className="qty-box">
                                            <div className="input-group">
                                              <button
                                                onClick={() =>
                                                  updateQty(item, -1)
                                                }
                                              >
                                                -
                                              </button>

                                              <input
                                                className="qty-adj form-control"
                                                type="text"
                                                value={item.quantity}
                                                readOnly
                                                style={{
                                                  width: '40px',
                                                  textAlign: 'center',
                                                }}
                                              />

                                              <button
                                                onClick={() =>
                                                  updateQty(item, 1)
                                                }
                                              >
                                                +
                                              </button>
                                            </div>
                                          </div>

                                          {/* Delete */}
                                          <div className="pro-add">
                                            <button
                                              onClick={() =>
                                                removeItem(item.cart_id)
                                              }
                                            >
                                              🗑
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </li>
                                ))}
                              </ul>

                              <ul className="cart_total">
                                <li>
                                  subtotal : <span>₹{total.toFixed(2)}</span>
                                </li>

                                <li>
                                  shipping <span>free</span>
                                </li>

                                <li>
                                  taxes <span>₹{tax}</span>
                                </li>

                                <li>
                                  <div className="total">
                                    total <span>₹{finalTotal.toFixed(2)}</span>
                                  </div>
                                </li>

                                <li>
                                  <div className="buttons">
                                    <Link
                                      to="/wishlist"
                                      className="btn btn-solid btn-block btn-md"
                                    >
                                      view wishlist
                                    </Link>
                                  </div>
                                </li>
                              </ul>
                            </>
                          )}
                        </div>
                        <div className="cart_media">
                          {!user ? (
                            // ❌ NOT LOGGED IN
                            <div className="text-center p-4">
                              <h5>You need to login first 🔐</h5>
                              <Link
                                to="/login"
                                className="btn btn-solid btn-md mt-3"
                              >
                                Login
                              </Link>
                            </div>
                          ) : (
                            // ✅ LOGGED IN → SHOW WISHLIST + TOTAL
                            <>
                              <ul className="cart_product">
                                {(cartItems || []).map((item) => (
                                  <li key={item.cart_id}>
                                    <div className="media">
                                      <img
                                        alt="product"
                                        className="me-3"
                                        src={
                                          item.product_image ||
                                          '../assets/images/layout-5/product/1.jpg'
                                        }
                                      />

                                      <div className="media-body">
                                        <h4>Product #{item.product_desc_id}</h4>
                                        <h6>
                                          ₹{item.unit_price} × {item.quantity}
                                        </h6>

                                        <div className="addit-box">
                                          {/* Quantity Control */}
                                          <div className="qty-box">
                                            <div className="input-group">
                                              <button
                                                onClick={() =>
                                                  updateQty(item, -1)
                                                }
                                              >
                                                -
                                              </button>

                                              <input
                                                className="qty-adj form-control"
                                                type="text"
                                                value={item.quantity}
                                                readOnly
                                                style={{
                                                  width: '40px',
                                                  textAlign: 'center',
                                                }}
                                              />

                                              <button
                                                onClick={() =>
                                                  updateQty(item, 1)
                                                }
                                              >
                                                +
                                              </button>
                                            </div>
                                          </div>

                                          {/* Delete */}
                                          <div className="pro-add">
                                            <button
                                              onClick={() =>
                                                removeItem(item.cart_id)
                                              }
                                            >
                                              🗑
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </li>
                                ))}
                              </ul>

                              <ul className="cart_total">
                                <li>
                                  subtotal : <span>₹{total.toFixed(2)}</span>
                                </li>

                                <li>
                                  shipping <span>free</span>
                                </li>

                                <li>
                                  taxes <span>₹{tax}</span>
                                </li>

                                <li>
                                  <div className="total">
                                    total <span>₹{finalTotal.toFixed(2)}</span>
                                  </div>
                                </li>

                                <li>
                                  <div className="buttons">
                                    <Link
                                      to="/wishlist"
                                      className="btn btn-solid btn-block btn-md"
                                    >
                                      view wishlist
                                    </Link>
                                  </div>
                                </li>
                              </ul>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Wishlist modal close */}

                    <li
                      className="mobile-cart item-count"
                      onClick={openCart}
                      style={{ cursor: 'pointer', listStyle: 'none' }}
                    >
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        viewBox="0 0 512 512"
                        style={{ enableBackground: 'new 0 0 512 512' }}
                        xmlSpace="preserve"
                      >
                        <g>
                          <g>
                            <path
                              d="M443.209,442.24l-27.296-299.68c-0.736-8.256-7.648-14.56-15.936-14.56h-48V96c0-25.728-9.984-49.856-28.064-67.936
C306.121,10.24,281.353,0,255.977,0c-52.928,0-96,43.072-96,96v32h-48c-8.288,0-15.2,6.304-15.936,14.56L68.809,442.208
c-1.632,17.888,4.384,35.712,16.48,48.96S114.601,512,132.553,512h246.88c17.92,0,35.136-7.584,47.232-20.8
C438.793,477.952,444.777,460.096,443.209,442.24z
M319.977,128h-128V96c0-35.296,28.704-64,64-64
c16.96,0,33.472,6.784,45.312,18.656C313.353,62.72,319.977,78.816,319.977,96V128z"
                            />
                          </g>
                        </g>
                      </svg>

                      <div className="item-count-contain inverce">
                        {(cartItems || []).length}
                      </div>
                    </li>
                  </ul>
                  <div className="toggle-nav">
                    <i className="fa fa-bars sidebar-bar"></i>
                  </div>
                </div>
              </div>
            </div>
            {/* Add to cart bar */}
            <div id="cart_side" className="add_to_cart right">
              <Link className="overlay" onClick={closeCart}></Link>
              <div className="cart-inner">
                <div className="cart_top">
                  <h3>my cart</h3>
                  <div className="close-cart">
                    <Link onClick={closeCart}>
                      <i className="fa fa-times" aria-hidden="true"></i>
                    </Link>
                  </div>
                </div>
                {/* Product List */}

                <div className="cart_media">
                  {!user ? (
                    <div style={{ padding: '20px', textAlign: 'center' }}>
                      <p>You need to login first 🔒</p>
                      <Link to="/login" className="btn btn-solid btn-sm">
                        Login
                      </Link>
                    </div>
                  ) : (
                    <>
                      <ul className="cart_product">
                        {cartItems.length === 0 ? (
                          <p style={{ padding: '10px' }}>Cart is empty</p>
                        ) : (
                          cartItems.map((item) => (
                            <li key={item.cart_id}>
                              <div className="media">
                                <img
                                  alt="product"
                                  className="me-3 border p-2"
                                  src={item.image1 || download}
                                  onError={(e) => {
                                    e.currentTarget.src = download
                                  }}
                                />

                                <div className="media-body">
                                  <h4>
                                    {item.item_name
                                      .split(' ')
                                      .slice(0, 2)
                                      .join(' ')}
                                  </h4>

                                  <h6>
                                    ₹{item.mrp_price} × {item.quantity}
                                  </h6>
                                  {Number(item.qty) <= 0 && (
                                    <p
                                      style={{
                                        color: 'red',
                                        fontWeight: 'bold',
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
                                          // defaultValue="1"
                                          value={item.quantity || item.qty || 0}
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
                                              : item.quantity >=
                                                  Number(item.qty)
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
                                      <a
                                        style={{ cursor: 'pointer' }}
                                        onClick={() => removeItem(item.cart_id)}
                                      >
                                        <i
                                          class="fa fa-trash-o"
                                          aria-hidden="true"
                                        ></i>
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                          ))
                        )}
                      </ul>
                      <ul className="cart_total">
                        <li>
                          subtotal : <span>₹{total.toFixed(2)}</span>
                        </li>
                        <li>
                          shipping <span>free</span>
                        </li>
                        <li>
                          taxes <span>₹{tax.toFixed(2)}</span>
                        </li>
                        <li>
                          <div className="total">
                            total<span>₹{finalTotal.toFixed(2)}</span>
                          </div>
                        </li>
                        <li>
                          <div className="buttons">
                            <Link
                              to="/cartPage"
                              className="btn btn-solid btn-sm"
                              style={{
                                fontFamily: "'PT Sans', sans-serif",
                                fontSize: '16px',
                              }}
                            >
                              view cart
                            </Link>
                            <Link
                              to="/checkout"
                              className="btn btn-solid btn-sm"
                              style={{
                                fontFamily: "'PT Sans', sans-serif",
                                fontSize: '16px',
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
            {/* Add to cart bar end */}
          </div>
        </div>

        <div className="searchbar-input">
          <div className="input-group" style={{ position: 'relative' }}>
            <div className="input-group-append">
              <span className="input-group-text"></span>
            </div>
            <input
              type="text"
              className="form-control"
              placeholder="search your product"
              value={searchMain}
              onChange={(e) => setSearchMain(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearch()
                }
              }}
            />
            {suggestionsMain.length > 0 && (
              <div
                className="suggestion-box"
                style={{
                  position: 'absolute',
                  background: '#fff',
                  width: '100%', // ✅ full width
                  left: 0, // ✅ align properly
                  top: '100%', // input ke niche
                  border: '1px solid #ddd',
                  zIndex: 9999,
                  maxHeight: '300px',
                  overflowY: 'auto',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                }}
              >
                {suggestionsMain.map((item) => (
                  <div
                    key={item.productid}
                    onClick={() => {
                      setSearch('')
                      setSuggestions([])
                      navigate(
                        `/search?q=${encodeURIComponent(item.item_name)}`,
                      )
                    }}
                    style={{
                      padding: '10px',
                      cursor: 'pointer',
                      borderBottom: '1px solid #eee',
                    }}
                  >
                    {item.item_name}
                  </div>
                ))}
              </div>
            )}
            <div className="input-group-append">
              <span className="input-group-text close-searchbar"></span>
            </div>

            <span
              className="input-group-text close-searchbar"
              onClick={closeSearch}
              style={{ cursor: 'pointer' }}
            >
              <svg
                viewBox="0 0 329.26933 329"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="m194.800781 164.769531 128.210938-128.214843c8.34375-8.339844 8.34375-21.824219 0-30.164063-8.339844-8.339844-21.824219-8.339844-30.164063 0l-128.214844 128.214844-128.210937-128.214844c-8.34375-8.339844-21.824219-8.339844-30.164063 0-8.34375 8.339844-8.34375 21.824219 0 30.164063l128.210938 128.214843-128.210938 128.214844c-8.34375 8.339844-8.34375 21.824219 0 30.164063 4.15625 4.160156 9.621094 6.25 15.082032 6.25 5.460937 0 10.921875-2.089844 15.082031-6.25l128.210937-128.214844 128.214844 128.214844c4.160156 4.160156 9.621094 6.25 15.082032 6.25 5.460937 0 10.921874-2.089844 15.082031-6.25 8.34375-8.339844 8.34375-21.824219 0-30.164063zm0 0"></path>
              </svg>
            </span>
          </div>
        </div>

        {/* {suggestions.length > 0 && (
          <div
            className="suggestion-box"
            style={{
              position: 'absolute',
              background: 'white',
              width: '47%',
              alignItems: 'center',
              justifyContent: 'center',
              left: '28.5%',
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
        )} */}
      </div>
    </>
  )
}

export default MainHeader

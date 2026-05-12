import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getUser, setUser, logout } from '../../utils/auth'
import { useCart } from '../../context/CartContext'
import axios from 'axios'
import { useCallback } from 'react'
import download from './download.jfif'

const TopHeader = () => {
  const [wishlist, setWishlist] = useState([])
  const { fetchCart, setCartItems } = useCart()
  const [contactData, setContactData] = useState([])
  const [openDropdown, setOpenDropdown] = useState(false)

  const location = useLocation()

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
    if (window.closeWishlist) {
      window.closeWishlist()
    }
  }, [location.pathname])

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
    fetchWishlist() // initial load
  }, [fetchWishlist])

  useEffect(() => {
    const handleWishlistUpdate = (e) => {
      console.log('wishlistUpdated fired', e.detail) // debug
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
        console.error('Delete failed:', data)
      }
    } catch (err) {
      console.error(err)
    }
  }

  const total = wishlist.reduce(
    (sum, item) =>
      sum + Number(item.mrp_price || 0) * Number(item.wishlist_qty || 1), // ✅ FIX
    0,
  )

  const taxAmount = total * 0.18
  const finalAmount = total + taxAmount

  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const [user, setUserState] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const updateUser = () => {
      const u = JSON.parse(localStorage.getItem('user'))
      setUserState(u)
      if (!u) {
        setWishlist([])
      } else {
        fetchWishlist() // ✅ only when user exists
      }
    }

    updateUser()

    window.addEventListener('authChange', updateUser)

    return () => {
      window.removeEventListener('authChange', updateUser)
    }
  }, [])

  // ✅ Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // ✅ LOGIN API (FIXED URL + ERROR HANDLING)
  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('http://localhost:2600/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (res.ok) {
        // ✅ Save token
        localStorage.setItem('token', data.token)

        // ✅ 🔥 IMPORTANT: fresh profile fetch karo
        const profileRes = await axios.get(
          'http://localhost:2600/api/auth/profile',
          {
            headers: { Authorization: `Bearer ${data.token}` },
          },
        )

        const userData = profileRes.data.user

        // ✅ Save updated user with picture
        localStorage.setItem('user', JSON.stringify(userData))

        // ✅ UI update
        setUserState(userData)

        // ✅ trigger header refresh
        window.dispatchEvent(new Event('authChange'))

        await fetchCart()
        await fetchWishlist()

        setForm({
          email: '',
          password: '',
        })

        closeAccount()
      } else {
        alert(data.message || 'Login failed')
      }
    } catch (err) {
      console.error(err)
      alert('Server error')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    setUserState(null)
    setCartItems([])
    setWishlist([])
    window.dispatchEvent(new Event('wishlistUpdated'))
  }

  // ================= UI FUNCTIONS =================
  const handleOpenWishlist = (e) => {
    e.preventDefault()
    fetchWishlist()
    if (window.openWishlist) window.openWishlist()
  }

  const handleCloseWishlist = (e) => {
    if (e) e.preventDefault()
    if (window.closeWishlist) window.closeWishlist()
  }

  const openAccount = (e) => {
    e.preventDefault()
    if (window.openAccount) window.openAccount()
  }

  const closeAccount = (e) => {
    if (e) e.preventDefault()
    if (window.closeAccount) window.closeAccount()
  }

  useEffect(() => {
    const fetchUser = async () => {
      const localUser = getUser()
      if (!localUser) return

      setUserState(localUser) // initially from localStorage

      // ✅ Fetch fresh profile from API to get updated picture
      try {
        const token = localStorage.getItem('token')
        const res = await axios.get('http://localhost:2600/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` },
        })
        setUserState(res.data.user) // update state
        localStorage.setItem('user', JSON.stringify(res.data.user)) // update localStorage
      } catch (err) {
        console.error('Failed to fetch user profile', err)
      }
    }

    fetchUser()
  }, [])

  useEffect(() => {
    const $ = window.$

    if (!$) return

    $('.language-dropdown-open').slideUp()
    $('.curroncy-dropdown-open').slideUp()

    const handleLanguage = () => {
      $('.language-dropdown-open').slideToggle()
    }
    const handleCurroncy = () => {
      $('.curroncy-dropdown-open').slideToggle()
    }

    $('.language-dropdown-click').on('click', handleLanguage)
    $('.curroncy-dropdown-click').on('click', handleCurroncy)

    // cleanup
    return () => {
      $('.language-dropdown-click').off('click', handleLanguage)
      $('.curroncy-dropdown-click').off('click', handleCurroncy)
    }
  }, [])

  return (
    <>
      <div className="mobile-fix-option"></div>

      {/* ================= TOP HEADER ================= */}
      <div className="top-header2">
        <div className="custom-container">
          <div className="row">
            <div className="col-md-8 col-sm-12">
              <div className="top-header-left">
                <ul>
                  <li>
                    <a href="#" onClick={(e) => e.preventDefault()}>
                      bigdeal ecommerce always free delivery
                    </a>
                  </li>
                  <li>
                    <a href="tel:1234567890">
                      <i className="fa fa-phone"></i> Call Us:{' '}
                      {contactData[0]?.contact_phone}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* ================= RIGHT SECTION ================= */}
            <div className="col-md-4 col-sm-12">
              <div className="top-header-right">
                <ul>
                  <li>
                    <a
                      href="#"
                      onClick={handleOpenWishlist}
                      style={{ position: 'relative' }}
                    >
                      <i className="fa fa-heart"></i> wishlist
                      <span
                        style={{
                          position: 'absolute',
                          top: '-13px',
                          right: '60px',
                          background: 'red',
                          color: '#fff',
                          borderRadius: '50%',
                          padding: '0px 5px',
                          fontSize: '12px',
                        }}
                      >
                        {wishlist.length}
                      </span>
                    </a>
                  </li>

                  {/* LOGIN / USER */}
                  <li style={{ listStyle: 'none', position: 'relative' }}>
                    {' '}
                    {user ? (
                      <>
                        {' '}
                        <div
                          onClick={() => setOpenDropdown(!openDropdown)}
                          style={{
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            color: '#ffff',
                            fontWeight: 'bold',
                          }}
                        >
                          {' '}
                          My Account <i className="fa fa-angle-down"></i>{' '}
                        </div>{' '}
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
                            {' '}
                            <li style={{ display: 'block', width: '100%' }}>
                              {' '}
                              <Link
                                to="/profile"
                                style={{
                                  display: 'block',
                                  width: '100%',
                                  padding: '10px 15px',
                                  color: '#000',
                                  textDecoration: 'none',
                                  textAlign: 'start',
                                }}
                              >
                                {' '}
                                Profile{' '}
                              </Link>{' '}
                            </li>{' '}
                            <li style={{ display: 'block', width: '100%' }}>
                              {' '}
                              <Link
                                to="/wishlistPage"
                                style={{
                                  display: 'block',
                                  width: '100%',
                                  // padding: '10px 15px',
                                  color: '#000',
                                  textDecoration: 'none',
                                  textAlign: 'start',
                                }}
                              >
                                {' '}
                                Wishlist{' '}
                              </Link>{' '}
                            </li>{' '}
                            <li style={{ display: 'block', width: '100%' }}>
                              {' '}
                              <Link
                                to="/cartPage"
                                style={{
                                  display: 'block',
                                  width: '100%',
                                  paddingTop: '10px ',
                                  color: '#000',
                                  textDecoration: 'none',
                                  textAlign: 'start',
                                }}
                              >
                                {' '}
                                Cart{' '}
                              </Link>{' '}
                            </li>{' '}
                          </ul>
                        )}{' '}
                      </>
                    ) : (
                      <Link to="/login">
                        {' '}
                        <i className="fa fa-user"></i> Login{' '}
                      </Link>
                    )}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= WISHLIST ================= */}
      <div id="wishlist_side" className="add_to_cart right ">
        <a href="#" className="overlay" onClick={handleCloseWishlist}></a>
        <div className="cart-inner">
          <div className="cart_top">
            <h3 style={{ fontFamily: "'PT Sans', sans-serif" }}>my wishlist</h3>
            <div className="close-cart">
              <a href="#" onClick={handleCloseWishlist}>
                <i className="fa fa-times" aria-hidden="true"></i>
              </a>
            </div>
          </div>
          <div className="cart_media">
            {!user ? (
              // ❌ NOT LOGGED IN
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <p>You need to login first 🔒</p>
                <button className="btn btn-solid btn-sm" onClick={openAccount}>
                  Login
                </button>
              </div>
            ) : (
              // ✅ LOGGED IN
              <>
                <ul className="cart_product">
                  {wishlist.length === 0 ? (
                    <li style={{ padding: '20px', textAlign: 'center' }}>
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
                              src={item.image1 || download}
                              style={{
                                width: '70px',
                                height: '70px',
                                objectFit: 'cover',
                              }}
                              onError={(e) => {
                                e.currentTarget.src = download
                              }}
                            />
                          </a>

                          <div className="media-body">
                            <h4>
                              {item.item_name.split(' ').slice(0, 2).join(' ')}
                            </h4>
                            <h6>₹{item.mrp_price}</h6>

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
                                  onClick={() => removeWishlist(item.id)}
                                  style={{ background: 'none', border: 'none' }}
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
                  <li>
                    subtotal : <span>₹{total}</span>
                  </li>
                  <li>
                    shipping <span>free</span>
                  </li>
                  <li>
                    taxes <span>₹{taxAmount.toFixed(2)}</span>
                  </li>
                  <li>
                    <div className="total">
                      total <span>₹{finalAmount}</span>
                    </div>
                  </li>

                  <li>
                    <div className="buttons">
                      <Link
                        to="/wishlistPage"
                        className="btn btn-solid btn-block btn-md"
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

      {/* ================= LOGIN SIDEBAR ================= */}
      <div id="myAccount" className="add_to_cart right account-bar">
        <button className="overlay" onClick={closeAccount}></button>

        <div className="cart-inner">
          <div className="cart_top">
            <h3>my account</h3>
            <div className="close-cart">
              <button onClick={closeAccount}>
                <i className="fa fa-times"></i>
              </button>
            </div>
          </div>

          {/* ✅ LOGIN FORM */}
          <form className="theme-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Email"
                onChange={handleChange}
                value={form.email}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Enter your password"
                onChange={handleChange}
                value={form.password}
                required
              />
            </div>

            <div className="form-group">
              <button
                type="submit"
                className="btn btn-solid btn-md btn-block"
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </div>

            <div className="accout-fwd">
              <Link to="/forgotPassword">
                <h6>
                  <span>Forgot Password?</span>
                </h6>
              </Link>
              <Link to="/register" className="d-block">
                <h6>
                  you have no account ? <span>signup now</span>
                </h6>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default TopHeader

import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getUser, setUser, logout } from '../../utils/auth'
import { useCart } from '../../context/CartContext'

const TopHeader = () => {
  const [wishlist, setWishlist] = useState([])
  const { fetchCart, setCartItems } = useCart()

  const fetchWishlist = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await fetch('http://localhost:2600/api/wishlist', {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      })
      const data = await res.json()

      if (data.success) {
        setWishlist(data.data)
        console.log('Products data ', data.data)
      }
    } catch (err) {
      console.error(err)
    }
  }

  const removeWishlist = async (id) => {
    try {
      await fetch(`http://localhost:2600/api/wishlist/${id}`, {
        method: 'DELETE',
      })

      fetchWishlist() // refresh
    } catch (err) {
      console.error(err)
    }
  }

  const total = wishlist.reduce(
    (sum, item) => sum + item.unit_price * item.quantity,
    0,
  )

  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const [user, setUserState] = useState(null)
  const [loading, setLoading] = useState(false)

  // ✅ Load user from localStorage
  useEffect(() => {
    const u = getUser()
    setUserState(u)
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
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      // ✅ Safe JSON parse
      let data
      try {
        data = await res.json()
      } catch {
        throw new Error('Invalid server response')
      }

      if (res.ok) {
        setUser(data) // save token
        setUserState(data.user) // update UI instantly
        await fetchCart()
        closeAccount() // close sidebar
      } else {
        alert(data.message || 'Login failed')
      }
    } catch (err) {
      console.error('Login error:', err)
      alert('Server not reachable or CORS issue')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout() // localStorage clear
    setUserState(null) // user UI clear
    setCartItems([]) // ✅ cart clear (IMPORTANT)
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
                      <i className="fa fa-phone"></i> Call Us: 123 - 456 - 7890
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
                    <a href="#" onClick={handleOpenWishlist}>
                      <i className="fa fa-heart"></i> wishlist
                    </a>
                  </li>

                  {/* ✅ LOGIN / USER */}
                  <li>
                    {user ? (
                      <>
                        <Link to="/profile">
                          <span style={{ marginRight: '10px' }}>
                            Welcome,{' '}
                            {user.fullname.split(' ').slice(0, 1).join(' ')}
                          </span>
                        </Link>

                        <button
                          onClick={handleLogout}
                          className="btn btn-sm btn-solid"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <a href="#" onClick={openAccount}>
                        <i className="fa fa-user"></i> Login
                      </a>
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
            <h3>my wishlist</h3>
            <div className="close-cart">
              <a href="#" onClick={handleCloseWishlist}>
                <i className="fa fa-times" aria-hidden="true"></i>
              </a>
            </div>
          </div>
          <div className="cart_media">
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
                          className="me-3"
                          src={
                            item.image1 ||
                            '../assets/images/mega-store/product/1.jpg'
                          }
                          style={{
                            width: '70px',
                            height: '70px',
                            objectFit: 'cover',
                          }}
                          onError={(e) => {
                            e.currentTarget.src =
                              '../assets/images/mega-store/product/1.jpg' // fallback if image fails to load
                          }}
                        />
                      </a>

                      <div className="media-body">
                        <a href="#">
                          <h4>{item.item_name || 'Product'}</h4>
                        </a>

                        <h6>₹{item.unit_price || item.unit_price}</h6>

                        <div className="addit-box">
                          <div className="qty-box">
                            <div className="input-group">
                              <input
                                className="qty-adj form-control"
                                type="number"
                                value={item.quantity}
                                readOnly
                              />
                            </div>
                          </div>

                          <div className="pro-add">
                            <a href="#" onClick={() => removeWishlist(item.id)}>
                              <i className="fa fa-trash"></i>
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
                subtotal : <span>$1050.00</span>
              </li>
              <li>
                shpping <span>free</span>
              </li>
              <li>
                taxes <span>$0.00</span>
              </li>
              <li>
                <div className="total">
                  total<span>${total}</span>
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

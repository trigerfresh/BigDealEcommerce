import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getUser, setUser, logout } from '../../utils/auth'
import { useCart } from '../../context/CartContext'
import axios from 'axios'
import { useCallback } from 'react'
import defaultImg from './download.jfif'

const TopHeader = () => {
  const [user, setUserState] = useState(null)

  const [wishlist, setWishlist] = useState([])
  const [contactData, setContactData] = useState([])
  const [openDropdown, setOpenDropdown] = useState(false)
  const { fetchCart, setCartItems } = useCart()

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
    const u = getUser()
    setUserState(u)
  }, [])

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

  return (
    <div className="top-header2">
      <div className="custom-container">
        <div className="row">
          <div className="col-md-8 col-sm-12">
            <div className="top-header-left">
              <ul>
                <li>
                  <a href="#">bigdeal ecommerce always free delevery</a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa fa-phone"></i>Call Us:{' '}
                    {contactData[0]?.contact_phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-md-4 col-sm-12">
            <div className="top-header-right">
              <ul>
                <li>
                  <Link
                    to="#"
                    onClick={(e) => {
                      e.preventDefault()
                      openWishlist()
                    }}
                  >
                    <i className="fa fa-heart"></i> wishlist
                    <span
                      style={{
                        position: 'relative',
                        top: '-12px',

                        right: '155px',
                        background: 'red',
                        color: '#fff',
                        backgroundColor: '#f3725c',
                        borderRadius: '50%',
                        padding: '0px 5px',
                        fontSize: '12px',
                        left: '-75px',
                      }}
                    >
                      {wishlist.length}
                    </span>
                  </Link>
                </li>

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

      {/* Wishlist sidebar */}
      <div id="wishlist_side" className="add_to_cart right ">
        <Link className="overlay" onClick={() => closeWishlist()}></Link>
        <div className="cart-inner">
          <div className="cart_top">
            <h3 style={{ fontFamily: "'PT Sans', sans-serif" }}>my wishlist</h3>
            <div className="close-cart">
              <Link onClick={() => closeWishlist()}>
                <i className="fa fa-times" aria-hidden="true"></i>
              </Link>
            </div>
          </div>
          <div className="cart_media">
            {!user ? (
              // ❌ NOT LOGGED IN
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <p>You need to login first 🔒</p>
                <button className="btn btn-solid btn-sm" to="/login">
                  Login
                </button>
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
                            <h4>
                              {item.item_name.split(' ').slice(0, 2).join(' ')}
                            </h4>
                            <h6>₹{item.mrp_price}</h6>

                            <div className="addit-box">
                              <div className="qty-box">
                                {/* <input
                                  className="qty-adj form-control"
                                  value={item.wishlist_qty}
                                  readOnly
                                /> */}
                              </div>

                              <div className="pro-add">
                                <button
                                  onClick={() => removeWishlist(item.id)}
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
                  <li>
                    subtotal : <span>₹{total}</span>
                  </li>
                  <li>
                    shipping <span>free</span>
                  </li>
                  <li>
                    taxes <span>₹{taxAmount}</span>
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
                        className="btn btn-solid btn-block btn-md "
                        style={{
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
      {/* Wishlist sidebar end */}

      {/* Account sidebar start */}
      <div id="myAccount" className="add_to_cart right account-bar">
        <Link className="overlay" onClick={() => closeAccount()}></Link>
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
              <a href="#" className="btn btn-solid btn-md btn-block ">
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
      {/* Account sidebar end */}
    </div>
  )
}

export default TopHeader

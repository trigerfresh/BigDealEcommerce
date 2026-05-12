import React, { useEffect, useRef, useState } from 'react'
import MyAccountBar from '../PopUp/MyAccountBar'
import MySettingBar from '../PopUp/MySettingBar'
import WishlistBar from '../PopUp/WishlistBar'
import CartBar from '../PopUp/AddToCartBar'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../../context/CartContext'
import { getUser } from '../../../utils/auth'
import axios from 'axios'
import { Link } from 'react-router-dom'

const HeaderIcon = ({ toggleMenu }) => {
  const [showAccount, setShowAccount] = useState(false)
  const [showSetting, setShowSetting] = useState(false)
  const [showWishlist, setShowWishlist] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [wishlistCount, setWishlistCount] = useState(0)
  const [cartCount, setCartCount] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  const [user, setUserState] = useState(null)
  const [search, setSearch] = useState('')
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  const [suggestions, setSuggestions] = useState([])

  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const { cartItems, setCartItems, fetchCart } = useCart()

  const inputRef = useRef()

  const navigate = useNavigate()

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleSearch1 = () => {
    setIsMobileSearchOpen(true)
  }

  const closeSearch = () => {
    setSearch('')
    setSuggestions([])
    setIsMobileSearchOpen(false)
  }

  const handleSearch = () => {
    if (!search.trim()) return
    setSuggestions([])

    navigate(`/search?q=${encodeURIComponent(search)}`)
    setSearch('')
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

    const delay = setTimeout(fetchSuggestions, 100)
    return () => clearTimeout(delay)
  }, [search])

  useEffect(() => {
    const u = getUser()
    setUserState(u)
  }, [])

  // ✅ FETCH INITIAL COUNT FROM API
  const fetchWishlistCount = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const res = await fetch('http://localhost:2600/api/wishlist', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await res.json()
      if (data.success) {
        setWishlistCount(data.data.length)
      }
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchWishlistCount()
  }, [])

  // ✅ LISTEN EVENT FROM ANYWHERE
  useEffect(() => {
    const updateWishlist = (e) => {
      if (e?.detail !== undefined) {
        setWishlistCount(e.detail) // direct count
      } else {
        fetchWishlistCount() // fallback
      }
    }

    window.addEventListener('wishlistUpdated', updateWishlist)

    return () => {
      window.removeEventListener('wishlistUpdated', updateWishlist)
    }
  }, [])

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
      // ✅ remove from UI instantly
      setCartItems((prev) => prev.filter((item) => item.cart_id !== cart_id))
    }
  }

  const cartTotal = (cartItems || []).reduce((sum, item) => {
    const price = Number(item.mrp_price) || 0
    const qty = Number(item.quantity) || 0
    return sum + price * qty
  }, 0)

  const tax = cartTotal * 0.18
  const finalTotal = tax + cartTotal

  useEffect(() => {
    const u = getUser()
    setUserState(u)
  }, [])

  return (
    <>
      <div className="icon-block">
        <ul>
          <li className="mobile-search" onClick={() => setIsSearchOpen(true)}>
            {/* <a > */}

            <svg viewBox="0 0 612.01 612.01">
              <path
                d="M606.209,578.714L448.198,423.228C489.576,378.272,515,318.817,515,253.393C514.98,113.439,399.704,0,257.493,0
                                                C115.282,0,0.006,113.439,0.006,253.393s115.276,253.393,257.487,253.393c61.445,0,117.801-21.253,162.068-56.586
                                                l158.624,156.099c7.729,7.614,20.277,7.614,28.006,0C613.938,598.686,613.938,586.328,606.209,578.714z M257.493,467.8
                                                c-120.326,0-217.869-95.993-217.869-214.407S137.167,38.986,257.493,38.986c120.327,0,217.869,95.993,217.869,214.407
                                                S377.82,467.8,257.493,467.8z"
              />
            </svg>
            {/* </a> */}
          </li>
          {/* USER */}

          {/* SETTINGS */}
          {/* <li
            className="mobile-setting"
            onClick={() => setShowSetting(true)}
            style={{ cursor: 'pointer', marginRight: '6px' }}
          >
            <svg viewBox="0 0 512 512" width="20px">
              <path d="m272.066 512h-32.133c-25.989 0-47.134-21.144-47.134-47.133v-10.871c-11.049-3.53-21.784-7.986-32.097-13.323l-7.704 7.704c-18.659 18.682-48.548 18.134-66.665-.007l-22.711-22.71c-18.149-18.129-18.671-48.008.006-66.665l7.698-7.698c-5.337-10.313-9.792-21.046-13.323-32.097h-10.87c-25.988 0-47.133-21.144-47.133-47.133v-32.134c0-25.989 21.145-47.133 47.134-47.133h10.87c3.531-11.05 7.986-21.784 13.323-32.097l-7.704-7.703c-18.666-18.646-18.151-48.528.006-66.665l22.713-22.712c18.159-18.184 48.041-18.638 66.664.006l7.697 7.697c10.313-5.336 21.048-9.792 32.097-13.323v-10.87c0-25.989 21.144-47.133 47.134-47.133h32.133c25.989 0 47.133 21.144 47.133 47.133v10.871c11.049 3.53 21.784 7.986 32.097 13.323l7.704-7.704c18.659-18.682 48.548-18.134 66.665.007l22.711 22.71c18.149 18.129 18.671 48.008-.006 66.665l-7.698 7.698c5.337 10.313 9.792 21.046 13.323 32.097h10.87c25.989 0 47.134 21.144 47.134 47.133v32.134c0 25.989-21.145 47.133-47.134 47.133h-10.87c-3.531 11.05-7.986 21.784-13.323 32.097l7.704 7.704c18.666 18.646 18.151 48.528-.006 66.665l-22.713 22.712c-18.159 18.184-48.041 18.638-66.664-.006l-7.697-7.697c-10.313 5.336-21.048 9.792-32.097 13.323v10.871c0 25.987-21.144 47.131-47.134 47.131zm-106.349-102.83c14.327 8.473 29.747 14.874 45.831 19.025 6.624 1.709 11.252 7.683 11.252 14.524v22.148c0 9.447 7.687 17.133 17.134 17.133h32.133c9.447 0 17.134-7.686 17.134-17.133v-22.148c0-6.841 4.628-12.815 11.252-14.524 16.084-4.151 31.504-10.552 45.831-19.025 5.895-3.486 13.4-2.538 18.243 2.305l15.688 15.689c6.764 6.772 17.626 6.615 24.224.007l22.727-22.726c6.582-6.574 6.802-17.438.006-24.225l-15.695-15.695c-4.842-4.842-5.79-12.348-2.305-18.242 8.473-14.326 14.873-29.746 19.024-45.831 1.71-6.624 7.684-11.251 14.524-11.251h22.147c9.447 0 17.134-7.686 17.134-17.133v-32.134c0-9.447-7.687-17.133-17.134-17.133h-22.147c-6.841 0-12.814-4.628-14.524-11.251-4.151-16.085-10.552-31.505-19.024-45.831-3.485-5.894-2.537-13.4 2.305-18.242l15.689-15.689c6.782-6.774 6.605-17.634.006-24.225l-22.725-22.725c-6.587-6.596-17.451-6.789-24.225-.006l-15.694 15.695c-4.842 4.843-12.35 5.791-18.243 2.305-14.327-8.473-29.747-14.874-45.831-19.025-6.624-1.709-11.252-7.683-11.252-14.524v-22.15c0-9.447-7.687-17.133-17.134-17.133h-32.133c-9.447 0-17.134 7.686-17.134 17.133v22.148c0 6.841-4.628 12.815-11.252 14.524-16.084 4.151-31.504 10.552-45.831 19.025-5.896 3.485-13.401 2.537-18.243-2.305l-15.688-15.689c-6.764-6.772-17.627-6.615-24.224-.007l-22.727 22.726c-6.582 6.574-6.802 17.437-.006 24.225l15.695 15.695c4.842 4.842 5.79 12.348 2.305 18.242-8.473 14.326-14.873 29.746-19.024 45.831-1.71 6.624-7.684 11.251-14.524 11.251h-22.148c-9.447.001-17.134 7.687-17.134 17.134v32.134c0 9.447 7.687 17.133 17.134 17.133h22.147c6.841 0 12.814 4.628 14.524 11.251 4.151 16.085 10.552 31.505 19.024 45.831 3.485 5.894 2.537 13.4-2.305 18.242l-15.689 15.689c-6.782 6.774-6.605 17.634-.006 24.225l22.725 22.725c6.587 6.596 17.451 6.789 24.225.006l15.694-15.695c3.568-3.567 10.991-6.594 18.244-2.304z" />
              <path d="m256 367.4c-61.427 0-111.4-49.974-111.4-111.4s49.973-111.4 111.4-111.4 111.4 49.974 111.4 111.4-49.973 111.4-111.4 111.4zm0-192.8c-44.885 0-81.4 36.516-81.4 81.4s36.516 81.4 81.4 81.4 81.4-36.516 81.4-81.4-36.515-81.4-81.4-81.4z" />
            </svg>
          </li> */}

          {/* WISHLIST */}
          <li
            className="mobile-wishlist"
            onClick={() => setShowWishlist(true)}
            style={{
              cursor: 'pointer',
              marginRight: '6px',
              position: 'relative',
            }}
          >
            <svg viewBox="0 -28 512.001 512" width="20px">
              <path d="m256 455.515625c-7.289062 0-14.316406-2.640625-19.792969-7.4375-20.683593-18.085937-40.625-35.082031-58.21875-50.074219l-.089843-.078125c-51.582032-43.957031-96.125-81.917969-127.117188-119.3125-34.644531-41.804687-50.78125-81.441406-50.78125-124.742187 0-42.070313 14.425781-80.882813 40.617188-109.292969 26.503906-28.746094 62.871093-44.578125 102.414062-44.578125 29.554688 0 56.621094 9.34375 80.445312 27.769531 12.023438 9.300781 22.921876 20.683594 32.523438 33.960938 9.605469-13.277344 20.5-24.660157 32.527344-33.960938 23.824218-18.425781 50.890625-27.769531 80.445312-27.769531 39.539063 0 75.910156 15.832031 102.414063 44.578125 26.191406 28.410156 40.613281 67.222656 40.613281 109.292969 0 43.300781-16.132812 82.9375-50.777344 124.738281-30.992187 37.398437-75.53125 75.355469-127.105468 119.308594-17.625 15.015625-37.597657 32.039062-58.328126 50.167969-5.472656 4.789062-12.503906 7.429687-19.789062 7.429687zm-112.96875-425.523437c-31.066406 0-59.605469 12.398437-80.367188 34.914062-21.070312 22.855469-32.675781 54.449219-32.675781 88.964844 0 36.417968 13.535157 68.988281 43.882813 105.605468 29.332031 35.394532 72.960937 72.574219 123.476562 115.625l.09375.078126c17.660156 15.050781 37.679688 32.113281 58.515625 50.332031 20.960938-18.253907 41.011719-35.34375 58.707031-50.417969 50.511719-43.050781 94.136719-80.222656 123.46875-115.617188 30.34375-36.617187 43.878907-69.1875 43.878907-105.605468 0-34.515625-11.605469-66.109375-32.675781-88.964844-20.757813-22.515625-49.300782-34.914062-80.363282-34.914062-22.757812 0-43.652344 7.234374-62.101562 21.5-16.441406 12.71875-27.894532 28.796874-34.609375 40.046874-3.453125 5.785157-9.53125 9.238282-16.261719 9.238282s-12.808594-3.453125-16.261719-9.238282c-6.710937-11.25-18.164062-27.328124-34.609375-40.046874-18.449218-14.265626-39.34375-21.5-62.097656-21.5zm0 0" />
            </svg>
            {wishlistCount >= 0 && (
              <span
                style={{
                  position: 'absolute',
                  // background: "#f1bb3a",
                  color: '#fff',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  // fontSize: '13px',
                  fontWeight: '600',

                  ...(isScrolled
                    ? { top: '-1px', right: '1px' }
                    : {
                        top: '-10px',
                        left: '10px',
                        backgroundColor: '#f1bb3a',
                      }),
                }}
              >
                {wishlistCount}
              </span>
            )}
            <div className="cart-item">
              {/* <div>
                {wishlistCount} item <span>wishlist</span>
              </div> */}
              <div
                className="item-count-contain"
                // style={{
                //   position: 'relative',
                //   top: '-17px',
                //   left: '-10px',
                //   // backgroundColor: '#f1bb3a',
                //   padding: '3px',
                //   borderRadius: '50%',
                // }}
              >
                {/* {wishlistCount} */}
              </div>
            </div>
          </li>

          {/* CART */}
          {cartItems.length >= 0 && (
            <li
              className="mobile-cart"
              onClick={() => setShowCart(true)}
              style={{ cursor: 'pointer', marginRight: '8px' }}
            >
              <svg viewBox="0 0 512 512" width="20px">
                <path d="m508.828 141.863c-2.846-3.646-7.215-5.779-11.843-5.779h-374.636l-32.061-124.812c-1.704-6.634-7.689-11.272-14.544-11.272h-60.728c-8.293 0-15.016 6.716-15.016 15s6.723 15 15.016 15h49.079l105.318 410.007c1.704 6.634 7.689 11.272 14.545 11.272h2.05c-1.934 4.99-3.005 10.404-3.005 16.067 0 24.622 20.053 44.654 44.701 44.654s44.7-20.032 44.7-44.654c0-5.663-1.072-11.078-3.005-16.067h76.778c-1.933 4.99-3.005 10.404-3.005 16.067 0 24.622 20.052 44.654 44.7 44.654s44.7-20.032 44.7-44.654c0-5.663-1.072-11.078-3.005-16.067h7.624c8.293 0 15.016-6.716 15.016-15s-6.723-15-15.016-15h-241.585l-7.74-30.133h252.381c6.88 0 12.881-4.671 14.561-11.337l56.737-225.062c1.13-4.483.127-9.237-2.717-12.884zm-281.125 340.137c-8.089 0-14.669-6.574-14.669-14.654s6.581-14.654 14.669-14.654c8.089 0 14.669 6.574 14.669 14.654-.001 8.08-6.581 14.654-14.669 14.654zm160.167 0c-8.089 0-14.669-6.574-14.669-14.654s6.58-14.654 14.669-14.654 14.669 6.574 14.669 14.654-6.58 14.654-14.669 14.654zm40.675-120.854h-248.385l-50.105-195.061h347.663z" />
              </svg>
              {user && (
                <span
                  style={{
                    position: 'absolute',
                    // background: "#f1bb3a",
                    color: '#fff',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    fontWeight: '600',

                    ...(isScrolled
                      ? { top: '-1px', right: '-1px' }
                      : {
                          top: '-10px',
                          left: '12px',
                          zIndex: '10',
                          backgroundColor: '#f1bb3a',
                        }),
                  }}
                >
                  {cartItems.length}
                </span>
              )}
              <div
                className="item-count-contain"
                style={{
                  cursor: 'pointer',
                  width: '15px',
                  height: '18px',
                  borderRadius: '50%',
                  // backgroundColor: 'rgb(241, 187, 58)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  display: 'flex',
                }}
              >
                <p
                // style={{
                //   position: 'absolute',
                //   top: '0px',
                //   left: isMobile ? '5px' : '3px',
                //   color: '#ffff',
                //   fontWeight: 'bold',
                // }}
                >
                  {cartItems.length}
                </p>
              </div>
            </li>
          )}

          {/* Profile */}
          {isMobile &&
            (!user ? (
              <li
                className="mobile-user"
                onClick={() => navigate('/login')}
                style={{
                  cursor: 'pointer',
                  marginRight: '6px',
                  position: 'relative',
                  left: '67%',
                }}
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
              <li
                className="mobile-user"
                style={{
                  position: 'relative',
                  left: '67%',
                }}
              >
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
                      height: '30px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      cursor: 'pointer',
                      border: '1px solid #ffffff',
                      left: '0px',
                      top: isMobile ? '5px' : '0px',
                    }}
                  />
                </Link>
              </li>
            ))}
        </ul>
        <div className="toggle-nav-desc" onClick={toggleMenu}>
          <i className="fa fa-bars sidebar-bar"></i>
        </div>
      </div>

      <div className="btn-group">
        <div className="gift-block">
          <div className="grif-icon">
            <i className="icon-gift"></i>
          </div>
          <div className="gift-offer">
            <p>gift box</p>
            <span>Festivel Offer</span>
          </div>
        </div>
      </div>
      {isSearchOpen && (
        <div
          // className="searchbar-input"
          className="border"
          style={{
            position: 'fixed',
            top: '0%',
            left: 0,
            width: '100%',
            height: '20vh',
            background: '#fff',
            zIndex: 99999,
            padding: '15px',
          }}
        >
          <div className="input-group">
            {/* <span className="input-group-text">
              <svg viewBox="0 0 28.931 28.932">
                <path d="M28.344,25.518l-6.114-6.115c1.486-2.067,2.303-4.537,2.303-7.137c0-3.275-1.275-6.355-3.594-8.672C18.625,1.278,15.543,0,12.266,0C8.99,0,5.909,1.275,3.593,3.594C1.277,5.909,0.001,8.99,0.001,12.266c0,3.276,1.275,6.356,3.592,8.674c2.316,2.316,5.396,3.594,8.673,3.594c2.599,0,5.067-0.813,7.136-2.303l6.114,6.115c0.392,0.391,0.902,0.586,1.414,0.586c0.513,0,1.024-0.195,1.414-0.586C29.125,27.564,29.125,26.299,28.344,25.518z M6.422,18.111c-1.562-1.562-2.421-3.639-2.421-5.846S4.86,7.983,6.422,6.421c1.561-1.562,3.636-2.422,5.844-2.422s4.284,0.86,5.845,2.422c1.562,1.562,2.422,3.638,2.422,5.845s-0.859,4.283-2.422,5.846c-1.562,1.562-3.636,2.42-5.845,2.42S7.981,19.672,6.422,18.111z" />
              </svg>
            </span> */}

            <input
              type="text"
              className="form-control"
              placeholder="search your product"
              ref={inputRef}
              value={search || ''}
              onChange={(e) => setSearch(e.target.value)}
            />

            <span
              className="input-group-text close-searchbar"
              style={{ cursor: 'pointer' }}
              onClick={() => setIsSearchOpen(false)}
            >
              <svg viewBox="0 0 329.26933 329">
                <path d="m194.800781 164.769531 128.210938-128.214843c8.34375-8.339844 8.34375-21.824219 0-30.164063-8.339844-8.339844-21.824219-8.339844-30.164063 0l-128.214844 128.214844-128.210937-128.214844c-8.34375-8.339844-21.824219-8.339844-30.164063 0-8.34375 8.339844-8.34375 21.824219 0 30.164063l128.210938 128.214843-128.210938 128.214844c-8.34375 8.339844-8.34375 21.824219 0 30.164063 4.15625 4.160156 9.621094 6.25 15.082032 6.25 5.460937 0 10.921875-2.089844 15.082031-6.25l128.210937-128.214844 128.214844 128.214844c4.160156 4.160156 9.621094 6.25 15.082032 6.25 5.460937 0 10.921874-2.089844 15.082031-6.25 8.34375-8.339844 8.34375-21.824219 0-30.164063zm0 0" />
              </svg>
              X
            </span>
          </div>

          {suggestions.length > 0 && (
            <div
              style={{
                marginTop: '10px',
                background: '#fff',
                border: '1px solid #ddd',
                borderRadius: '6px',
                maxHeight: '200px',
                overflowY: 'auto',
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
                  style={{
                    padding: '8px',
                    cursor: 'pointer',
                    borderBottom: '1px solid #eee',
                  }}
                >
                  {item.item_name}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SIDE BARS */}
      {/* {showAccount && (
        <MyAccountBar closeSidebar={() => setShowAccount(false)} />
      )} */}

      {/* {search && <searchBar closeSidebar={() => setSearch(false)} />} */}

      {showWishlist && (
        <WishlistBar closeSidebar={() => setShowWishlist(false)} />
      )}

      {showCart && <CartBar closeSidebar={() => setShowCart(false)} />}
    </>
  )
}

export default HeaderIcon

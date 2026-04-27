import React, { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL
import noImage from '/assets/img/sof.png'
import { getUser } from '../../../utils/auth'

const WishlistBar = ({ closeSidebar }) => {
  const [user, setUserState] = useState(null)
  const [wishlist, setWishlist] = useState([])

  const navigate = useNavigate()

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
    const handleWishlistUpdate = (e) => {
      console.log('Wishlist updated fired', e.detail)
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
      sum + Number(item.mrp_price || 0) * Number(item.wishlist_qty || 1),
    0,
  )

  const taxAmount = total * 0.18
  const finalAmount = total + taxAmount

  useEffect(() => {
    const u = getUser()
    setUserState(u)
  }, [])

  return (
    <div id="wishlist_side" className="add_to_cart right open-side">
      <a
        href="#"
        className="overlay"
        onClick={(e) => {
          e.preventDefault()
          closeSidebar()
        }}
      ></a>

      <div className="cart-inner">
        {/* Header */}
        <div className="cart_top">
          <h3>My Wishlist</h3>

          <div className="close-cart">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                closeSidebar()
              }}
            >
              <i className="fa fa-times"></i>
            </a>
          </div>
        </div>

        <div className="cart_media">
          {/* Products */}
          <ul className="cart_product">
            {wishlist.length === 0 ? (
              <p style={{ padding: '20px' }}>Wishlist is empty</p>
            ) : (
              wishlist.map((item) => (
                <li key={item._id}>
                  <div className="media">
                    <img
                      src={item.image1}
                      alt={item.item_name}
                      className="wishlist-img border"
                      style={{
                        width: '70px',
                        height: '70px',
                        objectFit: 'contain',
                        background: '#f5f5f5',
                        padding: '5px',
                        borderRadius: '6px',
                      }}
                      onError={(e) => (e.target.src = noImage)}
                    />

                    <div className="media-body ps-2">
                      <h4>{item.item_name.split(' ').slice(0, 2).join(' ')}</h4>
                      <h6>₹{item.mrp_price}</h6>

                      <button
                        onClick={() => removeWishlist(item.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: 'red',
                        }}
                      >
                        <i className="fa fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>

          {/* Button */}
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
                  className="btn btn-solid btn-block btn-md"
                  style={{
                    paddingLeft: '35px',
                  }}
                >
                  view Wishlist
                </Link>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default WishlistBar

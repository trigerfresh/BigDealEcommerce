import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import noImage from './download.jfif'
import { useCart } from '../context/CartContext'

// BASE URLS
const API_URL = 'http://localhost:2600/api'
const IMAGE_BASE_URL = 'https://orozone.in/uatcms/'

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(true)
  const { cartItems, setCartItems, fetchCart } = useCart()

  // ✅ FETCH WISHLIST
  const fetchWishlist = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.get(`${API_URL}/wishlist`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })

      if (res.data.success) {
        setWishlist(res.data.data)
      }
    } catch (error) {
      console.log('Wishlist Error:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWishlist()
  }, [])

  // ✅ ADD TO CART
  const handleAddToCart = async (product) => {
    try {
      const qty = Number(product.quantity) || 0

      if (qty <= 0) {
        alert('Out of Stock')
        return
      }

      const token = localStorage.getItem('token')
      if (!token) {
        alert('Please login.')
        return
      }

      const res = await fetch(`${API_URL}/cart/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productid: product.productid,
          quantity: 1, // ✅ always 1 add
          unit_price: product.sale_price, // ✅ FIXED
        }),
      })

      const data = await res.json()

      if (res.ok) {
        alert('Added to cart ✅')
        fetchCart()

        // ✅ Reduce quantity in UI instantly
        setWishlist((prev) =>
          prev.map((p) =>
            p.productid === product.productid
              ? {
                  ...p,
                  quantity: (Number(p.quantity) || 0) - 1,
                }
              : p,
          ),
        )
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.error('Error in handleAddToCart:', err)
    }
  }

  const updateCartQty = async (item, change) => {
    const cartItem = getCartItem(item.productid)

    // अगर cart में नहीं है → पहले add करो
    if (!cartItem && change === 1) {
      return handleAddToCart(item)
    }

    if (!cartItem) return

    const newQty = cartItem.quantity + change

    // ❌ अगर qty 0 हो गई → remove
    if (newQty <= 0) {
      return removeQty(cartItem.cart_id)
    }

    try {
      const token = localStorage.getItem('token')

      const res = await fetch(`${API_URL}/cart/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          cart_id: cartItem.cart_id,
          quantity: newQty,
          unit_price: cartItem.unit_price,
        }),
      })

      if (res.ok) {
        setCartItems((prev) =>
          prev.map((c) =>
            c.cart_id === cartItem.cart_id
              ? {
                  ...c,
                  quantity: newQty,
                }
              : c,
          ),
        )
      }
    } catch (err) {
      console.error(err)
    }
  }

  const getCartItem = (productid) => {
    return cartItems.find((c) => c.productid === productid)
  }
  const removeQty = async (cart_id) => {
    const token = localStorage.getItem('token')
    if (!token) return setIsLoggedIn(false)

    const res = await fetch(`http://localhost:2600/api/cart/${cart_id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (res.ok) {
      setCartItems((prev) => prev.filter((i) => i.cart_id !== cart_id))
    } else if (res.status === 401) {
      localStorage.removeItem('token')
      setIsLoggedIn(false)
    }
  }

  // ✅ REMOVE ITEM
  const removeItem = async (id) => {
    try {
      const token = localStorage.getItem('token')

      await axios.delete(`${API_URL}/wishlist/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })

      // ✅ No refetch → no scroll jump
      setWishlist((prev) => prev.filter((item) => item.id !== id))
    } catch (error) {
      console.error(error)
    }
  }
  // ✅ IMAGE FIX
  const getImage = (img) => {
    if (!img || img.trim() === '') return noImage
    if (img.startsWith('http')) return img
    return IMAGE_BASE_URL + img.replace(/\\/g, '/')
  }

  return (
    <section className="wishlist-section">
      <div className="container">
        <div className="wishlist-header">
          <h3 className="wishlist-title text-center m-1">My Wishlist</h3>

          <div className="wishlist-breadcrumb text-end">
            <Link to="/">Home</Link>
            <span>&gt;</span>
            <span className="active">Wishlist</span>
          </div>
        </div>

        <div style={{ minHeight: '500px' }}>
          {loading ? (
            <div className="text-center m-5">
              <div className="spinner-border text-primary"></div>
            </div>
          ) : wishlist.length === 0 ? (
            <div className="text-center p-3">
              <p>Your wishlist is empty 😢</p>
            </div>
          ) : (
            <>
              <h5 className="mb-3">Total Items: {wishlist.length}</h5>

              {/* ✅ DESKTOP TABLE */}
              <div className="d-none d-md-block">
                <div style={{ overflowX: 'auto' }}>
                  <table
                    className="table table-bordered text-center"
                    style={{ minWidth: '800px' }}
                  >
                    <thead className="table-dark">
                      <tr>
                        <th style={{ textAlign: 'left' }}>Product</th>
                        <th>Image</th>
                        <th>Price</th>
                        <th>Add To Cart</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {wishlist.map((item) => (
                        <tr key={item.id}>
                          <td style={{ textAlign: 'left' }}>
                            {item.item_name}
                          </td>

                          <td>
                            <img
                              src={getImage(item.image1) || noImage}
                              alt={item.item_name}
                              style={{ width: 70, height: 70 }}
                              className="border"
                              onError={(e) => {
                                e.currentTarget.src = noImage
                              }}
                            />
                          </td>

                          <td>₹{item.sale_price}</td>

                          <td>
                            <div className="d-flex justify-content-center">
                              <button
                                className="btn btn-sm btn-secondary"
                                onClick={() => updateCartQty(item, -1)}
                              >
                                -
                              </button>

                              <span className="mx-2">
                                {getCartItem(item.productid)?.quantity || 0}
                              </span>

                              <button
                                className="btn btn-sm btn-success"
                                onClick={() => updateCartQty(item, 1)}
                              >
                                +
                              </button>
                            </div>
                          </td>

                          <td>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => removeItem(item.id)}
                            >
                              🗑
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ✅ MOBILE VIEW (CARD) */}
              <div className="d-block d-md-none">
                {wishlist.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      padding: '10px',
                      marginBottom: '10px',
                      background: '#fff',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <img
                        src={getImage(item.image1)}
                        alt={item.item_name}
                        style={{ width: 80, height: 80 }}
                        className="border"
                        onError={(e) => {
                          e.currentTarget.src = noImage
                        }}
                      />

                      <div style={{ flex: 1 }}>
                        <h6 style={{ margin: 0 }}>{item.item_name}</h6>

                        <p style={{ margin: '5px 0' }}>
                          <b>Price:</b> ₹{item.sale_price}
                        </p>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                          }}
                        >
                          <button
                            className="btn btn-sm btn-secondary"
                            onClick={() => updateCartQty(item, -1)}
                          >
                            -
                          </button>

                          <span>
                            {getCartItem(item.productid)?.quantity || 0}
                          </span>

                          <button
                            className="btn btn-sm btn-success"
                            onClick={() => updateCartQty(item, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeItem(item.id)}
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* ✅ BUTTONS */}
              <div className="mt-3">
                <Link to="/" className="btn btn-success btn-sm">
                  Continue Shopping
                </Link>

                <Link to="/checkout" className="btn btn-primary btn-sm ms-2">
                  Checkout
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default WishlistPage

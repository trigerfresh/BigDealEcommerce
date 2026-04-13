import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import noImage from '/assets/img/sof.png'
import { useCart } from '../context/CartContext'

// BASE URLS
const API_URL = 'http://localhost:2600/api'
const IMAGE_BASE_URL = 'https://orozone.in/uatcms/'

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(true)
  const { fetchCart } = useCart()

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

  // ✅ REMOVE ITEM
  const removeItem = async (id) => {
    try {
      const token = localStorage.getItem('token')
      await axios.delete(`${API_URL}/wishlist/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      fetchWishlist()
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
          <div className="wishlist-breadcrumb  text-end">
            <Link to="/">Home</Link>
            <span>&gt;</span>
            <span className="active">Wishlist</span>
          </div>
        </div>

        {loading ? (
          <div className="text-center m-5">
            <div className="spinner-border text-primary"></div>
          </div>
        ) : wishlist.length === 0 ? (
          <div className="empty-wishlist text-center m-1 p-3">
            <p>Your wishlist is empty 😢</p>
          </div>
        ) : (
          <>
            <h5 className="mb-3">Total Items: {wishlist.length}</h5>

            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle text-center">
                <thead className="table-dark">
                  <tr>
                    {/* <th>#</th> */}
                    <th style={{ textAlign: 'left' }}>Product Name</th>
                    <th>Image</th>
                    <th>Price</th>
                    {/* <th>Quantity</th> */}
                    <th>Status</th> {/* ✅ NEW */}
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {wishlist.map((item, index) => {
                    const qty = Number(item.quantity) || 0

                    return (
                      <tr key={item.id}>
                        {/* <td>{index + 1}</td> */}

                        <td style={{ textAlign: 'left' }}>{item.item_name}</td>

                        <td>
                          <img
                            src={getImage(item.image1)}
                            alt={item.item_name}
                            style={{
                              width: '70px',
                              height: '70px',
                              objectFit: 'contain',
                            }}
                            onError={(e) => (e.target.src = noImage)}
                          />
                        </td>

                        {/* ✅ FIXED PRICE */}
                        <td>
                          ₹{item.sale_price}{' '}
                          {item.mrp_price > item.sale_price && (
                            <small
                              style={{
                                textDecoration: 'line-through',
                                color: '#888',
                              }}
                            >
                              ₹{item.mrp_price}
                            </small>
                          )}
                        </td>

                        {/* <td>{qty}</td> */}

                        {/* ✅ OUT OF STOCK LABEL */}
                        <td>
                          {qty <= 0 ? (
                            <span className="badge bg-danger">
                              Out of Stock
                            </span>
                          ) : (
                            <span className="badge bg-success">In Stock</span>
                          )}
                        </td>

                        <td>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => removeItem(item.id)}
                          >
                            <i className="fa fa-trash"></i>
                          </button>

                          <button
                            className="btn btn-success btn-sm m-1"
                            onClick={() => handleAddToCart(item)}
                            disabled={qty <= 0}
                          >
                            <i className="fa fa-shopping-cart"></i>
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>

              <div>
                <Link to="/" className="btn btn-success btn-sm p-2">
                  Continue Shopping
                </Link>

                <Link to="/checkout" className="btn btn-primary btn-sm m-1 p-2">
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default WishlistPage

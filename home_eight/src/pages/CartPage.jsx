import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import EditCart from './EditCart'
import noImage from './download.jfif'

const CartPage = () => {
  const { cartItems, setCartItems, fetchCart } = useCart()
  const navigate = useNavigate()

  const [showModal, setShowModal] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)

  // ✅ login state track karne ke liye
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'))

  // ================= FIX 1: Always fetch latest cart =================
  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      setCartItems([])
      navigate('/')
      return
    }

    fetchCart()
  }, [navigate, setCartItems])

  // ================= FIX 2: Sync cart to localStorage ALWAYS =================
  useEffect(() => {
    if (Array.isArray(cartItems)) {
      localStorage.setItem('cart', JSON.stringify(cartItems))
    }
  }, [cartItems])

  const updateQty = async (item, change) => {
    const stock = Number(item.qty || 0) // ✅ correct field
    const currentQty = Number(item.quantity || 0)

    // ❌ OUT OF STOCK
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
    if (!token) return setIsLoggedIn(false)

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
          i.cart_id === item.cart_id
            ? {
                ...i,
                quantity: newQty,
                final_amount: newQty * i.unit_price,
              }
            : i,
        ),
      )
    }
  }

  // ================= REMOVE ITEM =================
  const removeItem = async (cart_id) => {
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

  const handleUpdateFromModal = async (product, newQty) => {
    const token = localStorage.getItem('token')
    if (!token) return setIsLoggedIn(false)

    const res = await fetch('http://localhost:2600/api/cart/update', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        cart_id: product.cart_id,
        quantity: newQty,
        unit_price: product.unit_price,
      }),
    })

    if (res.ok) {
      setCartItems((prev) =>
        prev.map((i) =>
          i.cart_id === product.cart_id
            ? {
                ...i,
                quantity: newQty,
                final_amount: newQty * i.unit_price,
              }
            : i,
        ),
      )
      setShowModal(false)
    } else if (res.status === 401) {
      localStorage.removeItem('token')
      setIsLoggedIn(false)
    }
  }

  const total = cartItems.reduce((sum, item) => {
    const price = Number(item.mrp_price) || 0
    const qty = Number(item.quantity) || 0
    return sum + price * qty
  }, 0)

  const tax = total * 0.18
  const finalTotal = tax + total

  const handleCheckout = () => {
    const latestCart = Array.isArray(cartItems) ? cartItems : []

    localStorage.setItem('cart', JSON.stringify(latestCart)) // force fresh sync
    navigate('/checkout')
  }

  return (
    <div className="cart-page">
      {/* BREADCRUMB */}
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span> &gt; </span>
        <span className="active">Cart</span>
      </div>

      <h2 className="title">My Cart</h2>

      <div style={{ minHeight: '350px' }}>
        {cartItems.length === 0 ? (
          <p className="empty">Cart is empty 😢</p>
        ) : (
          <div className="cart-container">
            {/* LEFT */}
            <div>
              {cartItems.map((item) => (
                <div key={item.cart_id} className="cart-card">
                  <img
                    src={item.image1 || noImage}
                    alt={item.name}
                    onError={(e) => (e.target.src = noImage)}
                  />

                  <div className="cart-info">
                    <h4>{item.item_name}</h4>
                    {Number(item.qty || 0) <= 0 && (
                      <p style={{ color: 'red', fontWeight: 'bold' }}>
                        Out of Stock
                      </p>
                    )}
                    <p>₹{item.mrp_price}</p>
                    <p>
                      <b>Color:</b> {item.color || 'N/A'}
                    </p>

                    <div className="qty">
                      {/* MINUS */}
                      <button
                        onClick={() => updateQty(item, -1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>

                      <span className="p-2">{item.quantity}</span>

                      {/* PLUS */}
                      <button
                        onClick={() => updateQty(item, 1)}
                        disabled={item.quantity >= Number(item.qty || 0)} // ✅ FIXED
                        title={
                          item.quantity >= Number(item.qty || 0)
                            ? 'Stock limit reached'
                            : ''
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="actions">
                    <button
                      onClick={() => {
                        setSelectedItem(item)
                        setShowModal(true)
                      }}
                      className="edit"
                    >
                      <i className="fa-regular fa-pen-to-square"></i>
                    </button>

                    <button
                      onClick={() => removeItem(item.cart_id)}
                      className="remove"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT */}
            <div className="summary">
              <h3>Order Summary</h3>
              <p>Total Items: {cartItems.length}</p>
              <h2>₹{finalTotal.toFixed(2)}</h2>

              <button onClick={handleCheckout}>Checkout</button>
            </div>
          </div>
        )}

        {/* MODAL */}
        <EditCart
          show={showModal}
          onClose={() => setShowModal(false)}
          product={selectedItem}
          onSave={handleUpdateFromModal}
        />

        {/* ✅ RESPONSIVE CSS */}
        <style>{`
      .cart-page{
        padding:40px;
        background:#f8f8f8;
      }

      .breadcrumb{
        margin-bottom:20px;
      }

      .breadcrumb a{
        text-decoration:none;
        color:#007bff;
      }

      .title{
        text-align:center;
        margin-bottom:20px;
      }

      .cart-container{
        max-width:1000px;
        margin:auto;
        display:grid;
        grid-template-columns:3fr 1fr;
        gap:20px;
      }

      .cart-card{
        display:flex;
        gap:15px;
        background:#fff;
        padding:15px;
        border-radius:10px;
        margin-bottom:15px;
        align-items:center;
      }

      .cart-card img{
        width:100px;
        height:100px;
        object-fit:cover;
        border:1px solid #ccc;
      }

      .cart-info{
        flex:1;
      }

      .qty button{
        padding:4px 10px;
      }

      .actions{
        display:flex;
        flex-direction:column;
        gap:8px;
      }

      .edit{
        background:orange;
        color:#fff;
        border:none;
        padding:8px;
        cursor:pointer;
      }

      .remove{
        background:red;
        color:#fff;
        border:none;
        padding:8px;
        cursor:pointer;
      }

      .summary{
        background:#fff;
        padding:20px;
        border-radius:10px;
        height:fit-content;
      }

      .summary button{
        width:100%;
        padding:12px;
        background:#1e66d0;
        color:#fff;
        border:none;
        margin-top:10px;
        cursor:pointer;
      }

      .empty{
        text-align:center;
      }

      /* ✅ TABLET */
      @media (max-width: 768px){
        .cart-container{
          grid-template-columns:1fr;
        }
      }

      /* ✅ MOBILE */
      @media (max-width: 576px){

        .cart-page{
          padding:15px;
        }

        .cart-card{
          flex-direction:column;
          align-items:flex-start;
        }

        .cart-card img{
          width:100%;
          height:150px;
        }

        .actions{
          flex-direction:row;
          width:100%;
          justify-content:space-between;
        }

        .edit, .remove{
          flex:1;
        }

        .qty{
          margin-top:8px;
        }
      }
    `}</style>
      </div>
    </div>
  )
}

export default CartPage

// ================= STYLES =================
const styles = {
  page: {
    padding: '40px',
    background: '#f8f8f8',
  },
  breadcrumb: {
    marginBottom: '20px',
  },
  link: {
    textDecoration: 'none',
    color: '#007bff',
  },
  container: {
    maxWidth: '1000px',
    margin: 'auto',
    display: 'grid',
    gridTemplateColumns: '3fr 1fr',
    gap: '20px',
  },
  card: {
    display: 'flex',
    gap: '20px',
    background: '#fff',
    padding: '15px',
    borderRadius: '10px',
    marginBottom: '15px',
  },
  img: {
    width: '100px',
    height: '100px',
    objectFit: 'cover',
    border: '1px solid #ccc',
  },
  editBtn: {
    background: 'orange',
    color: '#fff',
    border: 'none',
    padding: '10px 25px',
    cursor: 'pointer',
  },
  removeBtn: {
    background: 'red',
    color: '#fff',
    border: 'none',
    padding: '10px',
    cursor: 'pointer',
  },
  summary: {
    background: '#fff',
    padding: '20px',
    borderRadius: '10px',
  },
  checkout: {
    width: '100%',
    padding: '12px',
    background: '#1e66d0',
    color: '#fff',
    border: 'none',
    marginTop: '10px',
    cursor: 'pointer',
  },
}

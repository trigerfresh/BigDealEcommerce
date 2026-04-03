import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import EditCart from './EditCart'

const CartPage = () => {
  const { cartItems, setCartItems, fetchCart } = useCart()
  const navigate = useNavigate()

  // ✅ login state track karne ke liye
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'))

  // ✅ redirect and fetch cart on login state change
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      setCartItems([]) // clear cart
      navigate('/') // redirect to home
    } else {
      fetchCart()
    }
  }, []) // empty dependency, runs on mount

  // ✅ Modal state
  const [showModal, setShowModal] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)

  // ================= UPDATE QTY =================
  const updateQty = async (item, change) => {
    const newQty = item.quantity + change
    if (newQty < 1) return

    const token = localStorage.getItem('token')
    if (!token) return setIsLoggedIn(false) // safety

    const res = await fetch('http://localhost:2600/api/cart/update', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        cart_id: item.cart_id,
        quantity: newQty,
        unit_price: item.unit_price,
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
    } else if (res.status === 401) {
      // unauthorized → logout
      localStorage.removeItem('token')
      setIsLoggedIn(false)
      navigate('/')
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

  // ================= MODAL UPDATE =================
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

  // ================= TOTAL =================
  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.final_amount || 0),
    0,
  )

  return (
    <div style={styles.page}>
      {/* BREADCRUMB */}
      <div style={styles.breadcrumb}>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        <span> &gt; </span>
        <span style={{ fontWeight: 600 }}>Cart</span>
      </div>

      <h2 style={{ textAlign: 'center' }}>My Cart</h2>

      {cartItems.length === 0 ? (
        <p style={{ textAlign: 'center' }}>Cart is empty 😢</p>
      ) : (
        <div style={styles.container}>
          {/* ================= LEFT ================= */}
          <div>
            {cartItems.map((item) => (
              <div key={item.cart_id} style={styles.card}>
                <img
                  src={item.image1}
                  alt=""
                  style={styles.img}
                  onError={(e) =>
                    (e.target.src = '/assets/images/product/1.jpg')
                  }
                />

                <div style={{ flex: 1 }}>
                  <h4>{item.item_name}</h4>
                  <p>₹{item.unit_price}</p>
                  <p>
                    <b>Color:</b> {item.color || 'N/A'}
                  </p>

                  {/* QTY */}
                  <div>
                    <button onClick={() => updateQty(item, -1)}>-</button>
                    <span style={{ margin: '0 10px' }}>{item.quantity}</span>
                    <button onClick={() => updateQty(item, 1)}>+</button>
                  </div>
                </div>

                {/* EDIT */}
                <button
                  onClick={() => {
                    setSelectedItem(item)
                    setShowModal(true)
                  }}
                  style={styles.editBtn}
                >
                  Edit
                </button>

                {/* REMOVE */}
                <button
                  onClick={() => removeItem(item.cart_id)}
                  style={styles.removeBtn}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* ================= RIGHT ================= */}
          <div style={styles.summary}>
            <h3>Order Summary</h3>
            <p>Total Items: {cartItems.length}</p>
            <h2>₹{total}</h2>

            <button
              style={styles.checkout}
              onClick={() => navigate('/layout3/checkout')}
            >
              Checkout
            </button>
          </div>
        </div>
      )}

      {/* ================= MODAL ================= */}
      <EditCart
        show={showModal}
        onClose={() => setShowModal(false)}
        product={selectedItem}
        onSave={handleUpdateFromModal}
      />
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

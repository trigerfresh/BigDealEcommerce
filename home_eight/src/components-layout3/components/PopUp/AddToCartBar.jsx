import React, { useEffect, useState } from 'react'
import { useCart } from '../../../context/CartContext'
import { getUser } from '../../../utils/auth'
import { Link } from 'react-router-dom'
import downloadImg from './download.jfif'

const CartBar = ({ closeSidebar }) => {
  const [items, setItems] = useState([])
  const [user, setUserState] = useState(null)

  const { cartItems, setCartItems, fetchCart } = useCart()

  useEffect(() => {
    const u = getUser()
    setUserState(u)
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

  return (
    <>
      <style>
        {`
        .custom-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
        }

        .custom-modal {
          background: #fff;
          padding: 25px;
          width: 350px;
          border-radius: 10px;
          text-align: center;
          position: relative;
        }
        `}
      </style>
      <div id="cart_side" className="add_to_cart left open-side">
        <a
          href="#"
          className="overlay"
          onClick={(e) => {
            e.preventDefault()
            closeSidebar()
          }}
        ></a>
        <div className="cart-inner">
          <div className="cart_top">
            <h3>My Cart</h3>
          </div>

          <div className="cart_media">
            <ul className="cart_product">
              {cartItems.map((item) => (
                <li key={item._id}>
                  <div className="media">
                    <img
                      src={item.image1 || downloadImg}
                      alt={item.item_name}
                      style={{
                        width: '80px',
                        height: '80px',
                        objectFit: 'contain',
                        borderRadius: '8px',
                      }}
                      onError={(e) => (e.target.src = downloadImg)}
                    />

                    <div className="media-body">
                      <h4>{item.item_name.split(' ').slice(0, 2).join(' ')}</h4>
                      <div style={{ display: 'flex', gap: '20px' }}>
                        <h6>₹{item.mrp_price}</h6>{' '}
                        <h6
                          style={{
                            textDecoration: 'line-through',
                            color: '#615e5e',
                          }}
                        >
                          ₹{item.mrp_price}
                        </h6>
                      </div>
                      <div className="addit-box">
                        {/* Quantity */}
                        <div className="qty-box">
                          <div className="input-group">
                            <button
                              onClick={() => updateQty(item, -1)}
                              disabled={item.quantity <= 1}
                            ></button>

                            <input
                              className="qty-adj form-control"
                              type="number"
                              defaultValue="1"
                              value={item.quantity || item.qty || 0}
                              readOnly
                              style={{ width: '40px', textAlign: 'center' }}
                            />

                            <button
                              onClick={() => updateQty(item, 1)}
                              disabled={
                                item.quantity >= Number(item.qty || 0) ||
                                Number(item.qty) <= 0
                              }
                              title={
                                Number(item.qty) <= 0
                                  ? 'Out of Stock'
                                  : item.quantity >= Number(item.qty)
                                    ? 'Stock limit reached'
                                    : ''
                              }
                            ></button>
                          </div>
                        </div>
                        {/* Actions */}
                        <div
                          className="pro-add"
                          style={{ display: 'flex', gap: '10px' }}
                        >
                          {/* Edit */}
                          {/* <button
                            onClick={() => {
                              setSelectedItem(item)
                              setShowEditModal(true)
                            }}
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                            }}
                          >
                            ✏
                          </button> */}

                          {/* Delete */}
                          <button
                            onClick={() => removeItem(item.cart_id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                            }}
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
                subtotal : <span>₹{cartTotal}</span>
              </li>
              <li>
                shpping <span>free</span>
              </li>
              <li>
                taxes <span>₹{tax}</span>
              </li>
              <li>
                <div className="total">
                  total<span>₹{finalTotal}</span>
                </div>
              </li>
              <li>
                <div className="buttons">
                  <Link
                    to="/cartPage"
                    className="btn btn-solid btn-sm "
                    style={{
                      fontFamily: "'PT Sans', sans-serif",
                      fontSize: '18px',
                      padding: '10px 10px',
                    }}
                  >
                    view cart
                  </Link>
                  <Link
                    to="/checkout"
                    className="btn btn-solid btn-sm"
                    style={{
                      fontFamily: "'PT Sans', sans-serif",
                      fontSize: '18px',
                      padding: '10px 20px',
                    }}
                  >
                    checkout
                  </Link>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
{
  /* Modal Styles */
}
;<style>
  {`
        .custom-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.custom-modal {
  background: #fff;
  padding: 25px;
  width: 400px;
  border-radius: 10px;
  position: relative;
}
        `}
</style>
export default CartBar

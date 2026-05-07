import React, { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Checkout = () => {
  const navigate = useNavigate()

  const { cartItems, fetchCart, setCartItems } = useCart()

  const [loading, setLoading] = useState(true)
  const [sameAddress, setSameAddress] = useState(false)
  const [placingOrder, setPlacingOrder] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    whatsapp: '',
    gst: '',
    address: '',
    country: 'India',
    state: '',
    city: '',
    pincode: '',
  })

  const [shipping, setShipping] = useState({
    name: '',
    whatsapp: '',
    address: '',
    country: 'India',
    state: '',
    city: '',
    pincode: '',
  })

  const [paymentMethod, setPaymentMethod] = useState('')
  const [referral, setReferral] = useState('')

  // ✅ LOAD CART
  useEffect(() => {
    const loadCart = async () => {
      await fetchCart()
      setLoading(false)
    }

    loadCart()
  }, [])

  // ✅ REDIRECT IF CART EMPTY
  useEffect(() => {
    if (!loading && cartItems.length === 0) {
      navigate('/cartPage')
    }
  }, [cartItems, loading, navigate])

  // ✅ SAFE ARRAY
  const safeCartItems = Array.isArray(cartItems) ? cartItems : []

  // ✅ TOTALS
  const total = safeCartItems.reduce((sum, item) => {
    const price = Number(item.mrp_price) || 0
    const qty = Number(item.quantity) || 0
    return sum + price * qty
  }, 0)

  const tax = total * 0.18
  const finalTotal = total + tax

  // ✅ FORM CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // ✅ SHIPPING CHANGE
  const handleShippingChange = (e) => {
    setShipping({
      ...shipping,
      [e.target.name]: e.target.value,
    })
  }

  // ✅ SAME ADDRESS
  const handleSameAddress = () => {
    setSameAddress((prev) => !prev)
  }

  // ✅ AUTO COPY ADDRESS
  useEffect(() => {
    if (sameAddress) {
      setShipping({
        name: formData.name,
        whatsapp: formData.whatsapp,
        address: formData.address,
        country: formData.country,
        state: formData.state,
        city: formData.city,
        pincode: formData.pincode,
      })
    }
  }, [sameAddress, formData])

  // ✅ PINCODE API
  const fetchPincodeDetails = async (pincode) => {
    if (pincode.length !== 6) return

    try {
      const res = await fetch(`http://localhost:2600/api/pincode/${pincode}`)

      const data = await res.json()

      if (res.ok) {
        setFormData((prev) => ({
          ...prev,
          city: data.city_name,
          state: data.state_name,
        }))
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handlePincodeChange = (e) => {
    const value = e.target.value

    handleChange(e)

    if (value.length === 6) {
      fetchPincodeDetails(value)
    }
  }

  // ✅ PLACE ORDER
  const handlePlaceOrder = async () => {
    try {
      setPlacingOrder(true)

      const token = localStorage.getItem('token')

      if (!token) {
        alert('Please login first')
        navigate('/login')
        return
      }

      // ✅ VALIDATION
      if (
        !formData.name ||
        !formData.phone ||
        !formData.email ||
        !formData.address ||
        !formData.city ||
        !formData.state ||
        !formData.pincode
      ) {
        alert('Please fill all required billing fields')
        return
      }

      if (!paymentMethod) {
        alert('Please select payment method')
        return
      }

      const payload = {
        billing: formData,
        shipping,
        totalAmount: finalTotal,
        paymentMethod,
        referralCode: referral,

        // ✅ ADD ORDER DATE & TIME
        orderDate: new Date().toISOString(),

        cartItems: safeCartItems.map((item) => ({
          product_name: item.item_name,
          quantity: item.quantity,
          unit_price: item.mrp_price,
          product_id: item.productid || item.product_id || item._id,
        })),
      }

      // ✅ CREATE ORDER
      const orderRes = await fetch('http://localhost:2600/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })

      const orderData = await orderRes.json()

      if (!orderRes.ok) {
        alert(orderData.message || 'Order failed')
        return
      }

      // ✅ CLEAR CART FROM DATABASE
      const clearRes = await fetch('http://localhost:2600/api/cart/clear', {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const clearData = await clearRes.json()

      console.log('CLEAR CART RESPONSE:', clearData)

      // ✅ FORCE CLEAR UI
      setCartItems([])

      // ✅ CLEAR LOCAL STORAGE
      localStorage.removeItem('cart')

      // ✅ OPTIONAL
      await fetchCart()

      alert(`Order Success ✅\nInvoice: ${orderData.invoiceNo}`)

      // ✅ REDIRECT
      navigate('/userOrders')
    } catch (err) {
      console.error(err)
      alert('Server error')
    } finally {
      setPlacingOrder(false)
    }
  }

  // ✅ LOADING
  if (loading) {
    return <div className="text-center m-5">Loading checkout...</div>
  }

  return (
    <>
      <div style={{ background: 'white' }}>
        <h4
          style={{
            textAlign: 'center',
            fontSize: '22px',
            paddingTop: '20px',
          }}
        >
          Checkout
        </h4>

        <div
          style={{
            textAlign: 'right',
            fontSize: '15px',
            marginBottom: '10px',
            paddingRight: '50px',
          }}
        >
          <Link to="/">Home</Link> &gt; <Link to="/cartPage">Cart</Link> &gt;{' '}
          <b>Checkout</b>
        </div>

        <div
          className="container mt-2"
          style={{
            background: 'white',
            width: '100%',
          }}
        >
          <div className="row m-1">
            {/* LEFT */}
            <div
              className="col-md-8 p-2"
              style={{
                border: '1px solid black',
                borderRadius: '10px',
              }}
            >
              <h6
                style={{
                  paddingBottom: '5px',
                  fontWeight: 'bold',
                  color: 'red',
                }}
              >
                * indicates required field
              </h6>

              <h4
                style={{
                  color: '#f0ad4e',
                  paddingBottom: '5px',
                  fontSize: '20px',
                }}
              >
                Billing Details
              </h4>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Name *</label>
                  <input
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Contact No *</label>
                  <input
                    className="form-control"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Email *</label>
                  <input
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Whatsapp No</label>
                  <input
                    className="form-control"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>GST No</label>
                  <input
                    className="form-control"
                    name="gst"
                    value={formData.gst}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Address *</label>
                  <input
                    className="form-control"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Country *</label>

                  <select
                    className="form-control"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                  >
                    <option>India</option>
                  </select>
                </div>

                <div className="col-md-3 mb-3">
                  <label>State *</label>

                  <input
                    className="form-control"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>City *</label>

                  <input
                    className="form-control"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Pincode *</label>

                  <input
                    className="form-control"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handlePincodeChange}
                  />
                </div>
              </div>

              <hr />

              <div className="mb-3">
                <input
                  type="checkbox"
                  checked={sameAddress}
                  onChange={handleSameAddress}
                />{' '}
                Same as billing address
              </div>

              <h4
                style={{
                  marginTop: '20px',
                  color: '#f0ad4e',
                }}
              >
                Shipping Details
              </h4>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Name *</label>

                  <input
                    className="form-control"
                    name="name"
                    value={shipping.name}
                    onChange={handleShippingChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Whatsapp No</label>

                  <input
                    className="form-control"
                    name="whatsapp"
                    value={shipping.whatsapp}
                    onChange={handleShippingChange}
                  />
                </div>

                <div className="col-md-12 mb-3">
                  <label>Address *</label>

                  <input
                    className="form-control"
                    name="address"
                    value={shipping.address}
                    onChange={handleShippingChange}
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Referral Code</label>

                  <input
                    className="form-control"
                    value={referral}
                    onChange={(e) => setReferral(e.target.value)}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Choose Payment Method *</label>

                  <select
                    className="form-control"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value="">Choose</option>
                    <option value="cod">Cash on Delivery</option>
                    <option value="upi">UPI</option>
                    <option value="credit">Credit Card</option>
                    <option value="debit">Debit Card</option>
                  </select>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: '20px',
                }}
              >
                <button
                  onClick={() => navigate('/cartPage')}
                  className="btn btn-primary"
                >
                  Back
                </button>

                <button
                  onClick={handlePlaceOrder}
                  className="btn btn-success"
                  disabled={placingOrder}
                >
                  {placingOrder ? 'Placing Order...' : 'Place Order'}
                </button>
              </div>
            </div>

            {/* RIGHT */}
            <div className="col-md-4">
              <div className="card mb-1 pt-1">
                <div
                  className="card-body"
                  style={{
                    border: '1px solid black',
                    borderRadius: '10px',
                  }}
                >
                  <h5>Order Summary</h5>

                  {safeCartItems.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>
                        {item.item_name} × {item.quantity}
                      </span>

                      <span>
                        ₹
                        {(Number(item.mrp_price) || 0) *
                          (Number(item.quantity) || 0)}
                      </span>
                    </div>
                  ))}

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>Tax</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>

                  <hr />

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                    }}
                  >
                    <b>Total</b>
                    <b>₹{finalTotal.toFixed(2)}</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Checkout

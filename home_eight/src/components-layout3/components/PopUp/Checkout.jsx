import React, { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Footer from '../Header/Footer'
import HeaderWarper from '../Header/HeaderWarper'

const Checkout = () => {
  const navigate = useNavigate()

  const [cartItems, setCartItems] = useState([])
  const [sameAddress, setSameAddress] = useState(false)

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

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || []
    if (cart.length === 0) navigate('/cartPage')
    setCartItems(cart)
  }, [])

  const total = cartItems.reduce((sum, item) => {
    // Ensure values are treated as numbers
    const price = Number(item.unit_price) || 0
    const qty = Number(item.quantity) || 0
    return price * qty
  }, 0)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleShippingChange = (e) => {
    setShipping({ ...shipping, [e.target.name]: e.target.value })
  }

  const handleSameAddress = () => {
    setSameAddress(!sameAddress)

    if (!sameAddress) {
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
  }

  const handlePlaceOrder = () => {
    const order = {
      items: cartItems,
      billing: formData,
      shipping: shipping,
      referralCode: referral,
      paymentMethod,
      totalAmount: total,
      date: new Date(),
    }

    localStorage.setItem('order', JSON.stringify(order))
    localStorage.removeItem('cart')

    alert('Order placed successfully')
    navigate('/layout3')
  }

  return (
    <>
      <HeaderWarper />
      <div style={{ background: 'white' }}>
        <h4
          style={{ textAlign: 'center', fontSize: '22px', paddingTop: '20px' }}
        >
          Checkout
        </h4>
        <div
          style={{
            textAlign: 'right',
            fontSize: '15px',
            background: 'white',
            marginBottom: '10px',
            paddingRight: '50px',
          }}
        >
          <Link to="/">Home</Link> &gt; <Link to="/cartPage">Cart</Link> &gt;{' '}
          <b>Checkout</b>
        </div>
        <div
          className="container mt-4"
          style={{ background: 'white', width: '100%' }}
        >
          {/* Breadcrumb */}

          <div className="row">
            {/* LEFT SIDE */}
            <div
              className="col-md-8"
              style={{
                border: '1px solid black',
                borderRadius: '10px',
                padding: '10px',
              }}
            >
              <h6
                style={{
                  color: 'black',
                  paddingBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                * indicates a required filed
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
                    type="text"
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Contact No *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Email *</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Whatsapp No</label>
                  <input
                    type="text"
                    className="form-control"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>GST No</label>
                  <input
                    type="text"
                    className="form-control"
                    name="gst"
                    value={formData.gst}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Address *</label>
                  <input
                    type="text"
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
                    onChange={handleChange}
                  />
                </div>
              </div>
              <hr></hr>

              {/* Same Address */}
              <div className="mb-3">
                <input
                  type="checkbox"
                  checked={sameAddress}
                  onChange={handleSameAddress}
                />{' '}
                Same as billing address
              </div>

              {/* Shipping */}
              <h4 style={{ marginTop: '20px', color: '#f0ad4e' }}>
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

                <div className="col-md-3 mb-3">
                  <label>Country *</label>
                  <input
                    className="form-control"
                    name="country"
                    value={shipping.country}
                    onChange={handleShippingChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>State *</label>
                  <input
                    className="form-control"
                    name="state"
                    value={shipping.state}
                    onChange={handleShippingChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>City *</label>
                  <input
                    className="form-control"
                    name="city"
                    value={shipping.city}
                    onChange={handleShippingChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Pincode *</label>
                  <input
                    className="form-control"
                    name="pincode"
                    value={shipping.pincode}
                    onChange={handleShippingChange}
                  />
                </div>
              </div>
              {/* Referral + Payment Row */}
              <div className="row">
                {/* Referral */}
                <div className="col-md-6 mb-3">
                  <label>Referral Code</label>
                  <input
                    type="text"
                    className="form-control"
                    value={referral}
                    onChange={(e) => setReferral(e.target.value)}
                    placeholder="Enter referral code"
                  />
                </div>

                {/* Payment */}
                <div className="col-md-6 mb-3">
                  <label>Choose Payment Method</label>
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
                {/* Back Button */}
                <button
                  onClick={() => navigate(-1)}
                  style={{
                    padding: '10px 20px',
                    border: 'none',
                    backgroundColor: '#007bff',
                    color: 'white',
                    borderRadius: '5px',
                    cursor: 'pointer',
                  }}
                >
                  Back
                </button>

                {/* Next Button */}
                <button
                  onClick={() => navigate('/next-page')} // replace with your next page route
                  style={{
                    padding: '10px 20px',
                    border: 'none',
                    backgroundColor: '#28a745',
                    color: 'white',
                    borderRadius: '5px',
                    cursor: 'pointer',
                  }}
                >
                  Next
                </button>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-md-4">
              <div className="card mb-3">
                <div
                  className="card-body"
                  style={{ border: '1px solid black', borderRadius: '10px' }}
                >
                  <h5>Apply Promocode</h5>
                  <input
                    className="form-control mb-2"
                    placeholder="Enter Promo Code (if any)"
                  />
                  <button className="btn btn-warning w-100">Apply</button>
                </div>
              </div>

              <div className="card">
                <div
                  className="card-body"
                  style={{ border: '1px solid black', borderRadius: '10px' }}
                >
                  <h5>Order Summary</h5>

                  {cartItems.map((item) => (
                    <div
                      key={item._id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '5px',
                      }}
                    >
                      <span>
                        ₹{item.price} × {item.quantity}
                      </span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}

                  <hr />

                  <div
                    style={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    <b>Total</b>
                    <b>₹{total}</b>
                  </div>

                  <button
                    onClick={handlePlaceOrder}
                    className="btn btn-primary w-100 mt-3"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Checkout

import React, { useState, useEffect } from 'react'

const EditCart = ({ show, onClose, product, onSave }) => {
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (product) {
      setQty(product.quantity)
    }
  }, [product])

  if (!show || !product) return null

  return (
    <div style={overlay}>
      <div style={modal}>
        {/* CLOSE */}
        <button onClick={onClose} style={closeBtn}>
          X
        </button>

        {/* PRODUCT INFO */}
        <div style={{ display: 'flex', gap: '20px' }}>
          <img
            src={product.image1}
            alt=""
            style={{ width: '120px', height: '120px', objectFit: 'cover' }}
          />

          <div>
            <h3>{product.item_name}</h3>
            <h4>₹{product.unit_price}</h4>
            <p>
              <b>Color:</b> {product.color || 'N/A'}
            </p>
          </div>
        </div>

        {/* QTY */}
        <div style={{ marginTop: '20px' }}>
          <h5>Quantity</h5>

          <div>
            <button onClick={() => setQty(qty - 1)} disabled={qty <= 1}>
              -
            </button>

            <span style={{ margin: '0 10px' }}>{qty}</span>

            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>
        </div>

        {/* ACTION */}
        <div style={{ marginTop: '20px' }}>
          <button onClick={() => onSave(product, qty)} style={saveBtn}>
            Update Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default EditCart

// ================= STYLES =================
const overlay = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  background: 'rgba(0,0,0,0.5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 999,
}

const modal = {
  background: '#fff',
  padding: '30px',
  borderRadius: '10px',
  width: '400px',
  position: 'relative',
}

const closeBtn = {
  position: 'absolute',
  top: '10px',
  right: '10px',
  border: 'none',
  background: 'red',
  color: '#fff',
  cursor: 'pointer',
}

const saveBtn = {
  padding: '10px 20px',
  background: '#007bff',
  color: '#fff',
  border: 'none',
}

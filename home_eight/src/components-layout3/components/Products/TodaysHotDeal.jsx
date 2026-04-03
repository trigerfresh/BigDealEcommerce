import React, { useEffect, useState } from 'react'
import axios from 'axios'

const HotDealCard = () => {
  const [products, setProducts] = useState([])
  const [selected, setSelected] = useState(null)

  // Fetch products
  useEffect(() => {
    axios
      .get('http://localhost:2600/admin/')
      .then((res) => {
        const data = res.data

        // Optional: filter only discounted products
        const hotDeals = data.filter(
          (product) => product.discount && product.discount > 0,
        )

        setProducts(hotDeals)

        if (hotDeals.length > 0) {
          setSelected(hotDeals[0])
        }
      })
      .catch((err) => console.error('API Error:', err))
  }, [])

  if (!selected) return null

  return (
    <div
      className="hot-deal-card b-g-white d-flex gap-3 align-items-start m-2"
      style={{
        maxWidth: '700px',
        minHeight: '350px',
        padding: '15px',
        margin: '100px',
      }}
    >
      {/* Left Panel */}
      <div className="hot-deal-left d-flex flex-column gap-3">
        <h5 style={{ fontWeight: 'bold', marginLeft: '20px' }}>
          TODAY'S HOT DEAL
        </h5>

        <img
          src={selected.image1}
          alt={selected.productName}
          className="img-fluid"
          style={{
            marginLeft: '20px',
            width: '180px',
            height: '280px',
            objectFit: 'cover',
            border: '1px solid #e1d6d6',
          }}
        />
      </div>

      {/* Center Info */}
      <div className="hot-deal-info d-flex flex-column mt-5">
        <h5>{selected.productName}</h5>

        {/* Rating */}
        <ul className="rating d-flex" style={{ listStyle: 'none', padding: 0 }}>
          {[...Array(5)].map((_, i) => (
            <li key={i}>
              <i
                className="fa fa-star"
                style={{
                  color: i < (selected.rating || 4) ? 'orange' : '#ccc',
                }}
              ></i>
            </li>
          ))}
        </ul>

        {/* Price */}
        <div className="price d-flex align-items-center">
          <span style={{ color: 'orange', fontWeight: '600' }}>
            ₹ {selected.price}
          </span>

          {selected.oldPrice && (
            <del style={{ marginLeft: '8px', color: '#999' }}>
              ₹ {selected.oldPrice}
            </del>
          )}
        </div>

        <p style={{ fontSize: '14px', color: '#555' }}>
          {selected.description || 'Limited time offer.'}
        </p>

        <button
          className="btn btn-normal btn-md"
          style={{ width: '130px', marginTop: '15px' }}
        >
          Shop Now
        </button>
      </div>

      {/* Right Thumbnails */}
      <div
        className="hot-deal-thumbnails d-flex flex-column gap-2 mt-4"
        style={{
          padding: '30px',
          maxHeight: '280px',
          overflowY: 'auto',
        }}
      >
        {products.map((prod) => (
          <img
            key={prod._id}
            src={prod.image1}
            alt={prod.productName}
            onClick={() => setSelected(prod)}
            style={{
              width: '60px',
              height: '90px',
              objectFit: 'cover',
              border: '1px solid #d6cdcd',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default HotDealCard

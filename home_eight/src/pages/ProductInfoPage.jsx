import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import noImage from '/assets/img/sof.png'

const ProductInfoPage = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [mainImage, setMainImage] = useState('')
  const [loading, setLoading] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:2600/api/product/${id}`)
        const data = res.data.data
        setProduct(data)
        setActiveIndex(0) // always first image default
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  if (loading) return <h3>Loading...</h3>
  if (!product) return <h3>Product not found</h3>

  return (
    <>
      <div style={{ paddingLeft: '30px', paddingTop: '20px' }}>
        <Link to="/">Home</Link>
        <span>&gt;</span>
        <span style={{ fontWeight: 600 }}>Product Page</span>
      </div>

      <div style={container}>
        {/* LEFT - IMAGES */}

        <div style={left}>
          <img
            src={product.images?.[activeIndex] || noImage}
            alt="main"
            style={mainImg}
            onError={(e) => (e.target.src = noImage)}
          />

          {/* THUMBNAILS */}
          <div style={thumbWrapper}>
            {product.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="thumb"
                style={{
                  ...thumb,
                  border:
                    activeIndex === i ? '2px solid blue' : '1px solid #ddd',
                  opacity: activeIndex === i ? 1 : 0.7,
                }}
                onClick={() => setActiveIndex(i)}
                onError={(e) => (e.target.src = noImage)}
              />
            ))}
          </div>
        </div>

        {/* RIGHT - DETAILS */}
        <div style={right}>
          <h2>{product.title}</h2>
          <h4 style={{ color: '#777' }}>{product.subtitle}</h4>

          <h3 style={{ color: 'green' }}>₹{product.price}</h3>

          <p style={{ marginTop: '20px' }}>{product.description}</p>

          {/* EXTRA DETAILS */}
          <div style={{ marginTop: '20px' }}>
            <p>
              <b>Category:</b> {product.category}
            </p>
            <p>
              <b>Brand:</b> {product.primary_category}
            </p>
            <p>
              <b>Color:</b> {product.color || 'Not available'}
            </p>
            <p>
              <b>Weight:</b> {product.weight || 'Not available'}
            </p>
          </div>

          {/* BULLET POINTS */}
          {product.bullet_pts?.length > 0 && (
            <ul style={{ marginTop: '20px' }}>
              {product.bullet_pts.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          )}

          {/* BUTTON */}
          <button style={btn}>Add to Cart</button>
        </div>
      </div>
    </>
  )
}

export default ProductInfoPage

const container = {
  display: 'flex',
  gap: '40px',
  padding: '40px',
}

const left = {
  flex: 1,
}

const right = {
  flex: 1,
}

const mainImg = {
  width: '100%',
  height: '400px',
  objectFit: 'cover',
  borderRadius: '8px',
  boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.1)',
}

const thumbWrapper = {
  display: 'flex',
  gap: '10px',
  marginTop: '10px',
  flexWrap: 'wrap',
}

const thumb = {
  width: '70px',
  height: '70px',
  objectFit: 'cover',
  cursor: 'pointer',
  border: '1px solid #ddd',
}

const btn = {
  marginTop: '20px',
  padding: '10px 20px',
  background: '#007bff',
  color: '#fff',
  border: 'none',
  borderRadius: '5px',
}

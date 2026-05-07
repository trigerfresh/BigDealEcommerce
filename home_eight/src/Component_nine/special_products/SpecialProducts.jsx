import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import { Link, useLocation } from 'react-router-dom'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './download.jfif'
import { useCart } from '../../context/CartContext'
import { useNavigate } from 'react-router-dom'

const ProductCard = ({ data, handleAddToCart, handleAddToWishlist }) => {
  const [hover, setHover] = useState(false)

  return (
    <div
      className="product-box"
      style={{
        position: 'relative',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        border: '1px solid #eee',
        borderRadius: 4,
        overflow: 'hidden',
        backgroundColor: '#fff',
        height: '350px',
        width: '95%', // Adjusted to 95% so 5 items fit perfectly with spacing
        margin: '0 auto',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        className="product-imgbox "
        style={{ position: 'relative', height: '280px', overflow: 'hidden' }}
      >
        <div className="product-front" style={{ height: '100%' }}>
          <Link to={`/special/${data.productid}`}>
            <img
              src={data.img || defaultImg}
              alt={data.title}
              onError={(e) => {
                e.currentTarget.src = defaultImg
              }}
              style={{
                width: '100%',
                height: '250px',
                objectFit: 'cover',
                position: 'relative',
                left: '2.5%',
                padding: '10px',
              }}
            />
          </Link>
        </div>

        <div className="product-back">
          <Link to={`/special/${data.productid}`}>
            <img
              src={data.img || data.img || defaultImg}
              className="img-fluid"
              alt={data.title}
              style={{
                width: '100%',
                height: '250px',
                objectFit: 'cover',
                position: 'relative',
                left: '2.5%',
                padding: '10px',
              }}
              onError={(e) => {
                e.currentTarget.src = defaultImg
              }}
            />
          </Link>
        </div>
      </div>

      <div
        className="product-detail detail-center"
        style={{
          padding: '10px 15px',
          flexShrink: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '120px',
        }}
      >
        {!hover ? (
          <div
            className="detail-title"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start', // Added as requested
              width: '100%',
              textAlign: 'left', // Changed to left to align the text and star icons
            }}
          >
            <div className="detail-left" style={{ color: '#f6b352' }}>
              {[...Array(5)].map((_, i) => (
                <i
                  key={i}
                  className="fa fa-star"
                  style={{ marginRight: '2px' }}
                ></i>
              ))}
            </div>

            <Link
              to={`/special/${data.productid}`}
              style={{
                textDecoration: 'none',
                color: '#000',
                fontWeight: '600',
                fontSize: '1rem',
                // marginBottom: '6px',
                display: 'inline-block',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                fontFamily: '"PT Sans", sans-serif',
              }}
            >
              {data.name}
            </Link>

            <div className="price">
              <span
                style={{
                  paddingRight: '20px',
                  textDecoration: 'line-through',
                  color: '#444444',
                  fontWeight: 'none',
                  fontFamily: '"PT Sans", sans-serif',
                  fontSize: '13px',
                }}
              >
                ₹{data.oldPrice || 0}
              </span>
              <span
                style={{
                  color: '#e94560',
                  fontWeight: '700',
                  // fontSize: '1rem',
                  fontFamily: '"PT Sans", sans-serif',
                  fontSize: '13px',
                }}
              >
                ₹{data.price}
              </span>
            </div>
          </div>
        ) : (
          <div
            className="icon-detail"
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'absolute',
              bottom: '10px',
              left: 0,
              right: 0,
              zIndex: 10,
            }}
          >
            <button
              onClick={() => handleAddToCart(data)}
              disabled={Number(data.quantity || 0) <= 0}
              style={{
                background: '#fff',
                border: '1px solid #ddd', // default border
                borderRadius: '4px', // square feel
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor:
                  Number(data.quantity || 0) <= 0 ? 'not-allowed' : 'pointer',
                opacity: Number(data.quantity || 0) <= 0 ? 0.3 : 1,
                transition: 'all 0.3s ease',
                color: '#000',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = '1px solid #444444' // pink border
                e.currentTarget.style.color = '#e94560' // icon pink
                e.currentTarget.style.background = '#f78195' // light pink bg
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = '1px solid #ddd'
                e.currentTarget.style.color = '#000'
                e.currentTarget.style.background = '#fff'
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor" // IMPORTANT: ye hi color change karega
                strokeWidth="2"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
            <a
              onClick={() => handleAddToWishlist(data)}
              style={{ color: '#333' }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </a>
            <Link to={`/special/${data.productid}`} style={{ color: '#333' }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </Link>

            <a
              href="#"
              style={{ color: '#333' }}
              onClick={(e) => e.preventDefault()}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="feather feather-refresh-cw"
              >
                <polyline points="23 4 23 10 17 10"></polyline>
                <polyline points="1 20 1 14 7 14"></polyline>
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
              </svg>
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

const CategoryProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { fetchCart } = useCart()

  const navigate = useNavigate()

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(5)

  const location = useLocation()
  const sliderRef = useRef(null)

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 2
    if (width < 768) return 2
    if (width < 992) return 3
    return 5
  }

  useEffect(() => {
    const handleResize = () => {
      setSlidesToShow(getSlides())
    }

    handleResize() // initial
    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setSlidesToShow(getSlides()) // 🔥 FORCE CORRECT VALUE
      setSliderKey((prev) => prev + 1)

      if (sliderRef.current) {
        sliderRef.current.slickGoTo(0, true)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [location.pathname])
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/special')
        const data = await res.json()

        const formattedProducts = data.data.map((p) => ({
          id: p.id,
          productid: p.productid,
          name: p.item_name,
          price: p.mrp_price,
          oldPrice: p.sale_price || null,
          img: p.image1,
          quantity: p.quantity,
        }))

        setProducts(formattedProducts) // ✅ FIXED
      } catch (err) {
        console.error('Error fetching products:', err)
      }
    }

    fetchProducts()
  }, [])

  const handleAddToCart = async (product) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('Please login first')
        return
      }
      const stock = Number(product.quantity || 0)
      if (stock <= 0) {
        alert('Out of stock')
        return
      }
      const res = await fetch('http://localhost:2600/api/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productid: product.productid,
          quantity: 1,
          unit_price: product.mrp_price,
        }),
      })

      const data = await res.json()
      if (res.ok) {
        alert('Added to cart ✅')
        fetchCart()

        setProducts((prev) =>
          prev.map((p) =>
            p.productid === product.productid
              ? {
                  ...p,
                  quantity: Math.max(Number(p.quantity || 0) - 1, 0),
                }
              : p,
          ),
        )
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handleAddToWishlist = async (product) => {
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(
        'http://localhost:2600/api/wishlist/addwishlist',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          body: JSON.stringify({
            productid: product.productid,
            product_desc_id: product.product_desc_id || product.id,
            quantity: 1,
            unit_price: product.price,
          }),
        },
      )
      window.dispatchEvent(new Event('wishlistUpdated'))
      const data = await res.json()
      if (data.success) {
        alert('Added to wishlist ❤️')
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.error(err)
    }
  }

  const productSlide6 = {
    dots: false,
    arrows: false,
    infinite: products.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  return (
    <section className="section-py-space ratio_square product">
      <div className="title8 section-big-my-space">
        <h4>special products</h4>
      </div>

      <div className="custom-container">
        <div className="row">
          <div className="col p-0">
            <div className="theme-tab product">
              <div className="tab-content-cls">
                <div className="tab-box active">
                  <Slider
                    key={sliderKey}
                    ref={sliderRef}
                    {...productSlide6}
                    className="product-slide-6 product-m no-arrow"
                  >
                    {products.map((p) => (
                      <div key={p.id}>
                        <ProductCard
                          data={p}
                          handleAddToCart={handleAddToCart}
                          handleAddToWishlist={handleAddToWishlist}
                        />
                      </div>
                    ))}
                  </Slider>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CategoryProducts

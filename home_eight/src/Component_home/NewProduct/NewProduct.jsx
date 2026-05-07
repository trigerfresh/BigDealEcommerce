import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import download from './download.jfif'
import axios from 'axios'
import { useCart } from '../../context/CartContext'
import { useNavigate, Link, useLocation } from 'react-router-dom'

const NewProduct = () => {
  const [productData, setProductData] = useState([])
  const [loading, setLoading] = useState(true)
  const { fetchCart } = useCart()

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(5)

  const location = useLocation()
  const sliderRef = useRef(null)

  const navigate = useNavigate()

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

  // 🔥 FETCH PRODUCTS (IMPORTANT: reusable for refresh)
  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:2600/api/newProduct')
      if (res.data.success) {
        setProductData(res.data.data)
      }
    } catch (err) {
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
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

        // ✅ update UI instantly
        setProductData((prev) =>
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

  const refreshProducts = async () => {
    await fetchProducts()
  }

  //wishlist code
  const handleAddToWishlist = async (product) => {
    try {
      const token = localStorage.getItem('token')

      const res = await fetch(
        'http://localhost:2600/api/wishlist/addwishlist',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }), // optional login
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

  const settings = {
    dots: false,
    arrows: false,
    infinite: productData.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  // Common styling for images to ensure they are the same size
  const imageStyle = {
    width: '100%',
    height: '280px', // Set a fixed height that fits your design
    objectFit: 'cover', // This crops the image to fill the area without stretching
    display: 'block',
  }

  if (loading) {
    return <p style={{ textAlign: 'center' }}>Loading products...</p>
  }

  return (
    <>
      <div className="title8 section-big-pt-space">
        <h4 style={{ fontFamily: "'PT Sans', sans-serif" }}>new product</h4>
      </div>

      <section className="section-big-mb-space ratio_square product">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 pr-0">
              <Slider
                key={sliderKey}
                ref={sliderRef}
                {...settings}
                className="product-slide-5 product-m no-arrow"
              >
                {productData.map((product) => (
                  <div key={product.productid}>
                    <div style={{ padding: '0px 0px' }}>
                      {' '}
                      {/* Adds spacing between slides */}
                      <div className="product-box product-box2">
                        <div
                          className="product-imgbox"
                          style={{ overflow: 'hidden' }}
                        >
                          <Link to={`/newProduct/${product.productid}`}>
                            <div className="product-front">
                              <a href="#">
                                <img
                                  src={product.image1 || download}
                                  className="img-fluid border p-2"
                                  alt={product.title}
                                  style={imageStyle}
                                  onError={(e) => {
                                    e.currentTarget.src = download // fallback if image fails to load
                                  }}
                                />
                              </a>
                            </div>
                            <div className="product-back">
                              <a href="#">
                                <img
                                  src={product.image1 || download}
                                  className="img-fluid border p-2"
                                  alt={product.title}
                                  style={imageStyle}
                                  onError={(e) => {
                                    e.currentTarget.src = download // fallback if image fails to load
                                  }}
                                />
                              </a>
                            </div>
                          </Link>

                          <div className="product-icon icon-inline">
                            <button
                              className="tooltip-top add-cartnoty"
                              onClick={() => handleAddToCart(product)}
                              disabled={Number(product.quantity || 0) <= 0}
                              title={
                                Number(product.quantity || 0) <= 0
                                  ? 'Out of Stock'
                                  : 'Add to cart'
                              }
                              style={{
                                opacity:
                                  Number(product.quantity || 0) <= 0 ? 0.3 : 1,
                                cursor:
                                  Number(product.quantity || 0) <= 0
                                    ? 'not-allowed'
                                    : 'pointer',
                              }}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="feather feather-shopping-cart"
                              >
                                <circle cx="9" cy="21" r="1"></circle>
                                <circle cx="20" cy="21" r="1"></circle>
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                              </svg>
                            </button>

                            <a
                              href="#"
                              className="add-to-wish tooltip-top"
                              data-tippy-content="Compare"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="feather feather-repeat"
                              >
                                <polyline points="17 1 21 5 17 9"></polyline>
                                <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
                                <polyline points="7 23 3 19 7 15"></polyline>
                                <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
                              </svg>
                            </a>

                            <a
                              className="tooltip-top"
                              onClick={() =>
                                navigate(`/newProduct/${product.productid}`)
                              }
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="feather feather-eye"
                              >
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                <circle cx="12" cy="12" r="3"></circle>
                              </svg>
                            </a>

                            <a
                              className="add-to-wish tooltip-top"
                              // data-tippy-content="Add to Wishlist"
                              onClick={() => handleAddToWishlist(product)}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="feather feather-heart"
                              >
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                              </svg>
                            </a>
                          </div>
                          <div className="new-label1">
                            <div
                              style={{
                                fontFamily: "'PT Sans', sans-serif",
                                position: 'absolute',
                                top: '0px',
                                left: '0px',
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                backgroundColor: '#4150b5',
                                color: '#ffffff',
                                // Flexbox properties
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                // Vendor prefixes (Optional in modern React, but included for accuracy)
                                WebkitBoxPack: 'center',
                                msFlexPack: 'center',
                                WebkitBoxAlign: 'center',
                                msFlexAlign: 'center',
                                // Transitions
                                WebkitTransition: 'all 0.5s ease',
                                transition: 'all 0.5s ease',
                                // Typography
                                textTransform: 'uppercase',
                                fontWeight: 700,
                                fontSize:
                                  'calc(10px + (14 - 10) * ((100vw - 320px) / (1920 - 320)))',
                              }}
                            >
                              new
                            </div>
                          </div>
                          <div
                            className="on-sale1"
                            style={{
                              fontFamily: "'PT Sans', sans-serif",
                              color: '#e62a16',
                              textTransform: 'uppercase',
                              position: 'absolute',
                              top: '40px',
                              right: '-10px',
                              padding: '0 6px',
                              fontSize:
                                'calc(11px + (15 - 11) * ((100vw - 320px) / (1920 - 320)))',
                              fontWeight: 700,
                              WebkitTransform: 'rotate(-90deg)', // -webkit- prefix ke liye Capital 'W' use hota hai
                              transform: 'rotate(-90deg)',
                            }}
                          >
                            on sale
                          </div>
                        </div>

                        {/* Fixed height for details ensures boxes align even if text lengths differ */}
                        <div
                          className="product-detail product-detail2"
                          style={{ minHeight: '100px' }}
                        >
                          <Link to={`/newProduct/${product.productid}`}>
                            <h3
                              style={{
                                fontWeight: 700,
                                fontSize:
                                  'calc(14px + (16 - 14) * ((100vw - 320px) / (1920 - 320)))',
                                textTransform: 'capitalize',
                                marginTop: '5px',
                                marginBottom: '5px',
                                color: '#444444',
                                maxWidth: '100%',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                fontFamily: "'PT Sans', sans-serif",
                              }}
                            >
                              {product.item_name}
                            </h3>
                          </Link>
                          <h5>
                            {product.productDescription}
                            <span>₹{product.sale_price}</span> &nbsp; ₹
                            {product.mrp_price}
                          </h5>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

;`<style>
.slick-slider {
  width: 100% !important;
}

.slick-track {
  display: flex !important;
}

.slick-slide {
  height: auto !important;
}
</style>`

export default NewProduct

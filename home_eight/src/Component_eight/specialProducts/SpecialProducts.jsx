import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './download.jfif'
import { useCart } from '../../context/CartContext'
import { useLocation, useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

const SpecialProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setIsLoading] = useState(true)

  const navigate = useNavigate()
  const { fetchCart } = useCart()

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
        setProducts(data.data)
      } catch (err) {
        console.log('Error while fetching data : ', err)
      }
    }
    fetchProducts()
  }, [])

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
      console.log(err)
    }
  }

  const settings = {
    dots: false,
    infinite: products.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
  }

  const imageStyle = {
    width: '100%',
    height: '280px',
    objectFit: 'cover',
    display: 'block',
  }

  return (
    <>
      <div className="title8 section-big-pt-space">
        <h4
          style={{
            color: '#444444',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            lineHeight: '1',
            fontWeight: '700',
            marginBottom: 0,
          }}
        >
          special products
        </h4>
      </div>

      <section className="section-big-mb-space ratio_square product">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 pr-0">
              <Slider
                key={sliderKey}
                ref={sliderRef}
                {...settings}
                className="product-slide-5 product-m no-arrow "
              >
                {products.map((product) => (
                  <div key={product.id}>
                    <div style={{ padding: '0 10px' }}>
                      <div className="product-box product-box2">
                        <div
                          className="product-imgbox"
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="product-front">
                            <Link to={`/special/${product.productid}`}>
                              <img
                                src={product.image1 || defaultImg}
                                className="img-fluid border p-2"
                                alt={product.item_name}
                                style={imageStyle}
                                onError={(e) => {
                                  e.currentTarget.src = defaultImg // fallback if image fails to load
                                }}
                              />
                            </Link>
                          </div>
                          <div className="product-back">
                            <Link to={`/special/${product.productid}`}>
                              <img
                                src={product.image1 || defaultImg}
                                className="img-fluid border p-2"
                                alt="product"
                                style={imageStyle}
                                onError={(e) => {
                                  e.currentTarget.src = defaultImg // fallback if image fails to load
                                }}
                              />
                            </Link>
                          </div>

                          <div className="product-icon icon-inline">
                            <button
                              className="tooltip-top add-cartnoty"
                              data-tippy-content="Add to cart"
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
                            <Link
                              className="add-to-wish tooltip-top"
                              data-tippy-content="Add to Wishlist"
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
                            </Link>
                            <Link
                              to={`/special/${product.productid}`}
                              className="tooltip-top"
                              data-tippy-content="Quick View"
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
                            </Link>

                            <a
                              href="#"
                              className="tooltip-top"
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
                                className="feather feather-refresh-cw"
                              >
                                <polyline points="23 4 23 10 17 10"></polyline>
                                <polyline points="1 20 1 14 7 14"></polyline>
                                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
                              </svg>
                            </a>
                          </div>
                          {/* NEW TAG REMOVED FROM HERE */}
                        </div>

                        <div
                          className="product-detail product-detail2"
                          style={{ minHeight: '120px' }}
                        >
                          {/* STAR RATING ADDED HERE */}
                          <div className="rating">
                            <i
                              className="fa fa-star"
                              style={{
                                color: '#ffa200',
                                fontSize: '14px',
                                marginRight: '2px',
                              }}
                            ></i>
                            <i
                              className="fa fa-star"
                              style={{
                                color: '#ffa200',
                                fontSize: '14px',
                                marginRight: '2px',
                              }}
                            ></i>
                            <i
                              className="fa fa-star"
                              style={{
                                color: '#ffa200',
                                fontSize: '14px',
                                marginRight: '2px',
                              }}
                            ></i>
                            <i
                              className="fa fa-star"
                              style={{
                                color: '#ffa200',
                                fontSize: '14px',
                                marginRight: '2px',
                              }}
                            ></i>
                            <i
                              className="fa fa-star"
                              style={{
                                color: '#ffa200',
                                fontSize: '14px',
                                marginRight: '2px',
                              }}
                            ></i>
                          </div>

                          <Link to={`/special/${product.productid}`}>
                            {' '}
                            <h3
                              style={{
                                fontSize: '16px',
                                textTransform: 'capitalize',
                                marginTop: '5px',
                                fontWeight: '700',

                                marginBottom: '5px',
                                color: '#444444',
                                maxWidth: '100%',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {product.item_name}
                            </h3>
                          </Link>
                          <Link to={`/special/${product.productid}`}>
                            <h5
                              style={{
                                fontWeight: '700',
                                marginBottom: '0',
                                fontSize: '16px',
                              }}
                            >
                              ₹{product.mrp_price}{' '}
                              <span
                                style={{
                                  color: '#999',
                                  textDecoration: 'line-through',
                                  marginLeft: '10px',
                                  fontWeight: '700',
                                  marginBottom: '0',
                                  fontSize: '16px',
                                }}
                              >
                                ₹{product.sale_price}
                              </span>
                            </h5>
                          </Link>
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

export default SpecialProducts

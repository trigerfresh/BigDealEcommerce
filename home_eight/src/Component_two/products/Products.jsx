import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { useCart } from '../../context/CartContext'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Products = () => {
  const [specialProducts, setSpecialProducts] = useState([])
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [featured, setFeatured] = useState([])
  const [dealsProducts, setDeals] = useState([])
  const [loading, setLoading] = useState(true)
  const { fetchCart } = useCart()

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(5)

  const location = useLocation()
  const sliderRef = useRef(null)

  const navigate = useNavigate()

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  const [isTablet, setIsTablet] = useState(
    window.innerWidth > 768 && window.innerWidth <= 1024,
  )

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024)
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 1
    if (width < 768) return 2
    if (width < 992) return 3
    return 4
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

  // ✅ FETCH BOTH APIs
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [specialRes, featuredRes, dealsRes, feature] = await Promise.all([
          fetch('http://localhost:2600/api/special'),
          fetch('http://localhost:2600/api/newProduct'),
          fetch('http://localhost:2600/api/deals'),
          fetch('http://localhost:2600/api/featured'),
        ])

        const specialData = await specialRes.json()
        const featuredData = await featuredRes.json()
        const dealsData = await dealsRes.json()
        const featureData = await feature.json()

        setSpecialProducts(specialData.data)
        setFeaturedProducts(featuredData.data)
        setDeals(dealsData.data)
        setFeatured(featureData.data)
      } catch (err) {
        console.error('Error fetching products:', err)
      }
    }

    fetchData()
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

        // ✅ FIX: update all product lists
        const updateList = (list) =>
          list.map((p) =>
            p.productid === product.productid
              ? {
                  ...p,
                  quantity: Math.max(Number(p.quantity || 0) - 1, 0),
                }
              : p,
          )

        setSpecialProducts((prev) => updateList(prev))
        setFeaturedProducts((prev) => updateList(prev))
        setDeals((prev) => updateList(prev))
        setFeatured((prev) => updateList(prev))
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.error(err)
    }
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

  const totalSlides = [
    specialProducts,
    featuredProducts,
    dealsProducts,
    featured,
  ].filter((item) => item?.length > 0).length

  // ✅ MAIN SLIDER (COLUMNS SLIDER)
  const settings = {
    dots: false,
    infinite: totalSlides > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    arrows: false,
  }

  // ✅ SINGLE COLUMN UI (ONLY 2 PRODUCTS)
  const renderProducts = (title, products, type) => (
    <div style={{ padding: '0 5px', width: '100%', height: '100%' }}>
      <div
        className="media-banner"
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          minHeight: '380px', // ✅ KEY FIX (increase if needed)
        }}
      >
        {/* Heading */}
        <div className="media-banner-box">
          <div className="media-heading">
            <h5>{title}</h5>
          </div>
        </div>

        {/* ONLY 2 PRODUCTS */}
        {products?.slice(0, 2)?.map((product, index) => (
          <div
            className="media-banner-box"
            key={product.id || product._id || index}
          >
            <div className="media border" style={{ alignItems: 'center' }}>
              {/* IMAGE */}
              <a href="#" className=" p-2">
                <div
                  style={{
                    width: '100px',
                    height: '100px',
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={
                      product.image1 ||
                      '../assets/images/layout-1/media-banner/3.jpg'
                    }
                    alt={product.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                    onError={(e) => {
                      e.currentTarget.src =
                        '../assets/images/layout-2/hot-deal/8.jpg'
                    }}
                  />
                </div>
              </a>

              {/* CONTENT */}
              <div className="media-body">
                <div className="media-contant">
                  <div>
                    <div className="product-detail">
                      <ul className="rating">
                        <li>
                          <i className="fa fa-star"></i>
                        </li>
                        <li>
                          <i className="fa fa-star"></i>
                        </li>
                        <li>
                          <i className="fa fa-star"></i>
                        </li>
                        <li>
                          <i className="fa fa-star"></i>
                        </li>
                        <li>
                          <i className="fa fa-star-o"></i>
                        </li>
                      </ul>
                      <p>
                        {(product.item_name || '')
                          .split(' ')
                          .slice(0, 2)
                          .join(' ')}
                      </p>
                      <h6>${product.mrp_price || '0.00'}</h6>
                    </div>

                    <div className="cart-info">
                      <button
                        className="tooltip-top"
                        data-tippy-content="Add to cart"
                        onClick={() => handleAddToCart(product)}
                        disabled={Number(product.quantity || 0) <= 0}
                        title={
                          Number(product.quantity || 0) <= 0
                            ? 'Out of Stock'
                            : 'Add to cart'
                        }
                        style={{
                          opacity: Number(product.quantity || 0) <= 0 ? 0.3 : 1,
                          cursor:
                            Number(product.quantity || 0) <= 0
                              ? 'not-allowed'
                              : 'pointer',
                        }}
                        tabIndex="-1"
                      >
                        {' '}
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
                        </svg>{' '}
                      </button>
                      <a
                        className="add-to-wish tooltip-top"
                        data-tippy-content="Add to Wishlist"
                        tabIndex="-1"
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
                          className="feather feather-heart add-to-wish"
                        >
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                      </a>
                      <Link
                        to={
                          type === 'new'
                            ? `/newProduct/${product.productid}`
                            : type === 'deals'
                              ? `/deals/${product.productid}`
                              : type === 'special'
                                ? `/special/${product.productid}`
                                : `/product-details/${product.productid}`
                        }
                        className="tooltip-top"
                        data-tippy-content="Quick View"
                        tabIndex="-1"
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
                        tabIndex="-1"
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
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* VIEW MORE */}
        <div className="media-banner-box">
          <div
            className="media-view"
            style={{
              display: 'flex',
              textAlign: 'start',
              marginTop: '10px',
              paddingBottom: '10px', // ✅ extra space
            }}
          >
            <Link to={`/${type}`}>
              <h5
                style={{
                  fontSize: isMobile ? '16px' : '',
                  margin: 0,
                }}
              >
                View More
              </h5>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <section className="section-big-py-space b-g-white">
      <div className="container p-0">
        {/* ✅ SLIDER START */}
        <Slider key={sliderKey} ref={sliderRef} {...settings}>
          {renderProducts('Special Offer', specialProducts, 'special')}
          {renderProducts('New Products', featuredProducts, 'newProducts')}
          {renderProducts('Deals Offer', dealsProducts, 'deals')}
          {renderProducts('Featured Offer', dealsProducts, 'deals')}
          {/* {renderProducts('Featured Products', featured)} */}
        </Slider>
      </div>
    </section>
  )
}

export default Products

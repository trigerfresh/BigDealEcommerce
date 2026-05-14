import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './download.jfif'
// import defaultImg1 from './11.jpg'
import { useCart } from '../../../context/CartContext'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'

const Special_Products = () => {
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

    if (width < 576) return 1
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

        if (data.success && Array.isArray(data.data)) {
          setProducts(data.data)
        } else {
          setProducts([])
        }
      } catch (err) {
        console.error('Error while fetching data : ', err)
      }
    }
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:2600/api/newProduct')
      if (res.data.success) {
        setProducts(res.data.data)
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
    infinite: products.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
  }

  if (!products.length) {
    return <div style={{ textAlign: 'center' }}>Loading products...</div>
  }

  return (
    <>
      {/* <div className="title1 section-my-space">
        <h4>Special Products</h4>
      </div> */}

      <section className="product section-big-pb-space">
        <div className="custom-container">
          <div className="row">
            <div className="col pr-0">
              <div className="product-slide-6 no-arrow mb--10">
                <Slider key={sliderKey} ref={sliderRef} {...settings}>
                  {products
                    .filter((p) => p) // ✅ remove null
                    .map((product, index) => {
                      const cleanText =
                        product.item_name
                          ?.replace(/<[^>]+>/g, '') // remove HTML
                          ?.slice(0, 40) || 'Product'

                      return (
                        <div key={index}>
                          <div style={{ width: '' }}>
                            <div className="product-box">
                              {/* IMAGE BOX */}
                              <div
                                className="product-imgbox"
                                style={{
                                  border: '1px solid gray',
                                  objectFit: 'contain',
                                }}
                              >
                                {/* FRONT IMAGE */}
                                <div
                                  className="product-front"
                                  style={{
                                    position: 'relative',
                                    zIndex: 2,
                                  }}
                                >
                                  <Link to={`/special/${product.productid}`}>
                                    <img
                                      src={product.image1 || defaultImg}
                                      className="img-fluid"
                                      alt="product"
                                      style={{
                                        height: '250px',
                                      }}
                                      onError={(e) => {
                                        e.currentTarget.src = defaultImg
                                      }}
                                    />
                                  </Link>
                                </div>

                                {/* BACK IMAGE */}
                                {/* <div className="product-back">
                                  <a href="#">
                                    <img
                                      src={product.image1 || defaultImg}
                                      className="img-fluid"
                                      alt="product"
                                      style={{
                                        height: '250px',
                                      }}
                                      onError={(e) => {
                                        e.currentTarget.src = defaultImg
                                      }}
                                    />
                                  </a>
                                </div> */}

                                {/* ICONS */}
                                <div
                                  className="product-icon icon-center"
                                  style={{
                                    zIndex: 999,
                                    pointerEvents: 'auto',
                                    opacity: window.innerWidth <= 768 ? 1 : '',
                                    visibility:
                                      window.innerWidth <= 768 ? 'visible' : '',
                                    bottom:
                                      window.innerWidth <= 768 ? '10px' : '',
                                    position: 'absolute',
                                  }}
                                >
                                  <div>
                                    <button
                                      // onclick=""
                                      className="tooltip-top"
                                      data-tippy-content="Add to cart"
                                      tabIndex="0"
                                      onClick={() => handleAddToCart(product)}
                                      disabled={
                                        Number(product.quantity || 0) <= 0
                                      }
                                      title={
                                        Number(product.quantity || 0) <= 0
                                          ? 'Out of Stock'
                                          : 'Add to cart'
                                      }
                                      style={{
                                        opacity:
                                          Number(product.quantity || 0) <= 0
                                            ? 0.3
                                            : 1,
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
                                      className="add-to-wish tooltip-top"
                                      data-tippy-content="Add to Wishlist"
                                      tabIndex="0"
                                      onClick={() =>
                                        handleAddToWishlist(product)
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
                                        className="feather feather-heart"
                                      >
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                      </svg>
                                    </a>
                                  </div>
                                  <div>
                                    <a
                                      className="tooltip-top add-to-wish"
                                      data-tippy-content="Quick View"
                                      tabIndex="0"
                                      onClick={() =>
                                        navigate(
                                          `/special/${product.productid}`,
                                        )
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
                                      href="#"
                                      className="tooltip-top"
                                      data-tippy-content="Compare"
                                      tabIndex="0"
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

                                <div className="new-label">
                                  <div>new</div>
                                </div>
                                <div className="on-sale">on sale</div>
                              </div>
                              {/* PRODUCT DETAILS */}
                              <div className="product-detail">
                                <div className="detail-title">
                                  <div className="detail-left">
                                    <div className="rating-star">
                                      <i className="fa fa-star"></i>
                                      <i className="fa fa-star"></i>
                                      <i className="fa fa-star"></i>
                                      <i className="fa fa-star"></i>
                                      <i className="fa fa-star"></i>
                                    </div>
                                    <a href="#" tabIndex="-1">
                                      <h6
                                        className="price-title"
                                        style={{
                                          fontSize: window.innerWidth
                                            ? '16px'
                                            : ' ',
                                        }}
                                      >
                                        {cleanText
                                          .split(' ')
                                          .slice(0, 2)
                                          .join(' ')}
                                      </h6>
                                    </a>
                                  </div>
                                  <div className="detail-right">
                                    <div
                                      className="check-price"
                                      style={{
                                        fontSize: window.innerWidth
                                          ? '16px'
                                          : ' ',
                                      }}
                                    >
                                      ₹ {product.mrp_price}
                                    </div>
                                    <div className="price">
                                      <div
                                        className="price"
                                        style={{
                                          fontSize: window.innerWidth
                                            ? '16px'
                                            : ' ',
                                        }}
                                      >
                                        ₹{product.sale_price}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Special_Products

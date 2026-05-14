import React, { useState, useEffect, useRef } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './download.jfif'
import { useLocation, useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

const SpecialProducts = () => {
  const [hoveredId, setHoveredId] = useState(null)
  const [products, setProducts] = useState([])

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
        setProducts(Array.isArray(data.data) ? data.data : [])
      } catch (err) {
        console.log('Error while fetching data : ', err)
      }
    }
    fetchProducts()
  }, [])

  // --- Slider Settings ---
  const settings = {
    dots: false,
    arrows: false,
    infinite: products.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  // --- Original Styles Maintained ---
  const cardStyle = {
    width: '95%', // Changed from 19% to 100% for slider compatibility
    height: '370px',
    background: '#ffffff',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)',
    margin: '1px',
  }

  const imageWrapper = {
    position: 'relative',
    width: '100%',
    height: '250px',
    marginBottom: '10px',
    padding: '5px',
  }

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    position: 'absolute',
    top: 0,
    left: 0,
    transition: 'opacity 0.4s ease',
  }

  const buttonStyle = {
    position: 'absolute',
    bottom: '15px',
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#ff6a00',
    color: '#fff',
    border: 'none',
    padding: '6px',
    cursor: 'pointer',
    width: '100%',
    fontWeight: '600',
  }

  const iconColumn = {
    position: 'relative',
    right: '-162px',
    top: '-5px',
    // gap: '5px',
    display: 'flex',
    flexDirection: 'column',
  }

  const iconBox = {
    width: '55px',
    height: '45px',
    background: '#ffffff',
    border: '1px solid #eee',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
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

  return (
    <>
      <div className="title8 section-big-pt-space">
        <h4>Special Products</h4>
      </div>

      <div
        style={{
          backgroundColor: '#ffffff',
          margin: '30px',
          padding: '0 10px',
        }}
      >
        <Slider key={sliderKey} ref={sliderRef} {...settings}>
          {products?.map((product, index) => (
            <div key={product.id} style={{ margin: '0 -10px' }}>
              {' '}
              {/* Wrapper for spacing between slides */}
              <div
                style={cardStyle}
                onMouseEnter={() => setHoveredId(index)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div style={imageWrapper} className="border">
                  <Link to={`/special/${product.productid}`}>
                    <img
                      src={product.image1 || defaultImg}
                      alt=""
                      style={{
                        ...imageStyle,
                        opacity: hoveredId === index ? 0 : 1,
                      }}
                      onError={(e) => {
                        e.currentTarget.src = defaultImg // fallback if image fails to load
                      }}
                    />

                    <img
                      src={product.image1 || defaultImg}
                      alt=""
                      style={{
                        ...imageStyle,
                        opacity: hoveredId === index ? 1 : 0,
                      }}
                      onError={(e) => {
                        e.currentTarget.src = defaultImg // fallback if image fails to load
                      }}
                    />
                  </Link>

                  {hoveredId === index && (
                    <>
                      <div style={iconColumn}>
                        <div style={iconBox} className="border">
                          <i
                            className="fa fa-heart"
                            onClick={() => handleAddToWishlist(product)}
                          ></i>
                        </div>
                        {/* <div style={iconBox}>
                          <i className="fa fa-shopping-cart"></i>
                        </div> */}
                        <div style={iconBox}>
                          <i
                            className="fa fa-eye"
                            onClick={() =>
                              navigate(`/special/${product.productid}`)
                            }
                          ></i>
                        </div>
                        <div style={iconBox}>
                          <i className="fa fa-retweet"></i>
                        </div>
                      </div>
                      {hoveredId === index && (
                        <button
                          // style={buttonStyle}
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

                            position: 'absolute',
                            bottom: '15px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: '#ff6a00',
                            color: '#fff',
                            border: 'none',
                            padding: '6px',
                            width: '100%',
                            fontWeight: '600',
                          }}
                        >
                          Add To Cart
                        </button>
                      )}
                    </>
                  )}
                </div>

                <div style={{ color: '#ffb400', fontSize: '18px' }}>
                  ★ ★ ★ ★ ★
                </div>
                <div
                  style={{
                    fontWeight: '600',
                    color: '#444444',
                    fontSize: window.innerWidth < 576 ? '16px' : ' ',
                  }}
                >
                  {(product.item_name || ' ').split(' ').slice(0, 2).join(' ')}
                </div>

                <div style={{ marginTop: '5px' }}>
                  <span
                    style={{
                      color: '#ff6a00',
                      fontWeight: 'bold',
                      fontSize: window.innerWidth < 576 ? '16px' : ' ',
                    }}
                  >
                    ₹{product.mrp_price}
                  </span>
                  <span
                    style={{
                      marginLeft: '5px',
                      textDecoration: 'line-through',
                      fontSize: window.innerWidth < 576 ? '16px' : ' ',
                    }}
                  >
                    ₹{product.sale_price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </>
  )
}

export default SpecialProducts

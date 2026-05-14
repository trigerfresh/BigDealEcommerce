import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './download.jfif'
import { useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { Link } from 'react-router-dom'

const TendingProducts = () => {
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

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/special')
        const data = await res.json()
        setProducts(data.data)
      } catch (err) {
        console.log('Error while fetching data', err)
      }
    }
    fetchProducts()
  }, [])

  const settings = {
    dots: false,
    infinite: products.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
  }

  return (
    <>
      <div className="title8 section-big-pt-space">
        <h4>Trending Products</h4>
      </div>

      <Slider key={sliderKey} ref={sliderRef} {...settings}>
        {products.map((product) => (
          <div key={product.id} style={{ padding: '10px' }}>
            <div className="product-card" style={productCardStyle}>
              {product.tag && <div style={tagStyle}>{product.tag}</div>}

              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '250px',
                  marginBottom: '10px',
                }}
              >
                <Link to={`/special/${product.productid}`}>
                  <img
                    src={product.image1 || defaultImg}
                    alt={product.title}
                    className="product-img-zoom"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease',
                      padding: '2px',
                      // borderBottom: '1px solid gray',
                      boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',
                    }}
                  />
                </Link>

                {/* Hover UI Section */}
                <div className="hover-actions-container">
                  <div style={sideIconsContainer}>
                    <div style={iconStyle} title="Compare/Refresh">
                      <a
                        onClick={() => handleAddToCart(product)}
                        disabled={Number(product.quantity || 0) <= 0}
                        title={
                          Number(product.quantity || 0) <= 0
                            ? 'Out of Stock'
                            : 'Add to cart'
                        }
                        style={{
                          width: '100%',
                          border: 'none',
                          padding: '8px',
                          fontWeight: 'bold',
                          fontSize: '15px',
                          opacity: Number(product.quantity || 0) <= 0 ? 0.3 : 1,
                          cursor:
                            Number(product.quantity || 0) <= 0
                              ? 'not-allowed'
                              : 'pointer',
                        }}
                      >
                        <i className="fa fa-shopping-cart"></i>
                      </a>
                    </div>
                    <div style={iconStyle} title="Add to Wishlist">
                      <a onClick={() => handleAddToWishlist(product)}>
                        <i className="fa fa-heart"></i>
                      </a>
                    </div>
                    <div style={iconStyle} title="Quick View">
                      <Link to={`/special/${product.productid}`}>
                        <i className="fa fa-eye"></i>
                      </Link>
                    </div>
                  </div>

                  {/* ADD TO CART WITH ICON */}
                  <button style={buttonStyle}>
                    <i
                      className="fa fa-shopping-cart"
                      style={{ marginRight: '8px' }}
                    ></i>
                    Add To Cart
                  </button>
                </div>
              </div>

              <div style={{ marginTop: '30px' }}>
                {/* <div style={{ color: '#ffb400', fontSize: '18px' }}>
                  ★ ★ ★ ★ ★
                </div> */}
                <Link to={`/special/${product.productid}`}>
                  <div
                    style={{
                      fontWeight: 'bold',
                      padding: '0 10px',
                      color: '#000',
                      fontSize: window.innerWidth ? '18px' : '14px',

                      // height: '40px',
                      overflow: 'hidden',
                    }}
                  >
                    {product.item_name.split(' ').slice(0, 2).join(' ')}
                  </div>
                </Link>
                <div
                  style={{
                    marginTop: '5px',
                    fontSize: window.innerWidth ? '18px' : ' ',
                  }}
                >
                  <span style={{ fontWeight: 'bold', color: '#ff6a00' }}>
                    ₹{product.mrp_price}
                  </span>
                  <span
                    style={{
                      textDecoration: 'line-through',
                      color: '#999',
                      marginLeft: '5px',
                      fontWeight: 'bold',
                      fontSize: window.innerWidth ? '18px' : ' ',
                    }}
                  >
                    ₹{product.sale_price}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      <style>{`
        .hover-actions-container {
          opacity: 0;
          visibility: hidden;
          transition: 0.3s ease-in-out;
        }
        
        .product-card:hover .hover-actions-container {
          opacity: 1;
          visibility: visible;
        }

        .product-card:hover .product-img-zoom {
          transform: scale(1.08);
        }

        .product-card:hover {
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          border-color: #ff6a00 !important;
        }

        /* Icon hover effect */
        .fa:hover {
          color: #ff6a00;
        }
      `}</style>
    </>
  )
}

// Inline Styles for cleaner look
const productCardStyle = {
  height: '350px',
  background: '#fff',
  textAlign: 'center',
  position: 'relative',
  overflow: 'hidden',
  border: '1px solid #eee',
  borderRadius: '10px',
  margin: '5px',
  transition: 'all 0.3s ease',
}

const tagStyle = {
  position: 'absolute',
  top: '10px',
  left: '10px',
  background: '#ffff',
  color: '#2fbb2f',
  padding: '3px 8px',
  fontSize: '11px',
  fontWeight: 'bold',
  borderRadius: '4px',
  textTransform: 'uppercase',
  zIndex: 2,
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
}

const sideIconsContainer = {
  position: 'absolute',
  right: '10px',
  top: '15px',
  display: 'flex',
  flexDirection: 'column',
  zIndex: 10,
}

const buttonStyle = {
  position: 'absolute',
  bottom: '0px',
  left: '0',
  background: '#ff6a00',
  color: '#fff',
  border: 'none',
  padding: '6px',
  cursor: 'pointer',
  width: '100%',
  zIndex: 9,
  fontWeight: 'bold',
  fontSize: '13px',
  borderRadius: '10px',
}

const iconStyle = {
  width: '35px',
  height: '35px',
  background: '#ffffff',
  border: '1px solid #eee',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  borderRadius: '50%', // Circle icons look better for side actions
  marginBottom: '8px',
  transition: '0.2s',
}

export default TendingProducts

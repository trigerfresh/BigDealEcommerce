import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './download.jfif'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

const SpecialProducts = () => {
  const [hoveredId, setHoveredId] = useState(null)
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
    if (width < 768) return 1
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
        console.error('Error while fetching data : ', err)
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
    arrows: false,
    dots: false,
    infinite: products.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
  }

  return (
    <>
      <div className="title1 section-my-space border">
        <h4 className="text-uppercase fw-bold ">Special Products</h4>
      </div>

      <section className="py-4 bg-white ">
        <div className="container-fluid px-4">
          <Slider key={sliderKey} ref={sliderRef} {...settings}>
            {products.map((product, index) => (
              <div key={index} className="px-2  m-1">
                <div
                  className="card border-0 shadow-sm h-100 p-3"
                  onMouseEnter={() => setHoveredId(index)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Image Section */}
                  <div
                    className="position-relative d-flex align-items-center justify-content-center mb-3 border"
                    style={{ height: '300px' }}
                  >
                    <Link to={`/special/${product.productid}`}>
                      <img
                        src={
                          hoveredId === index
                            ? product.image1 || defaultImg
                            : product.image1 || defaultImg
                        }
                        alt={product.title}
                        className="img-fluid "
                        style={{
                          minHeight: '200px',
                          objectFit: 'contain',
                          transition: '0.3s ease',
                        }}
                        onError={(e) => {
                          e.currentTarget.src = defaultImg
                        }}
                      />
                    </Link>

                    {/* Icons - Show only when hovered */}
                    {hoveredId === index && (
                      <div
                        className="position-absolute bottom-0 start-50 translate-middle-x mb-2 d-flex gap-2"
                        style={{ transition: '0.3s ease' }}
                      >
                        <div
                          className="bg-white shadow d-flex align-items-center justify-content-center"
                          // style={{ width: '40px', height: '40px' }}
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

                            width: '40px',
                            height: '40px',
                          }}
                        >
                          <i className="fa fa-shopping-cart"></i>
                        </div>

                        <div
                          className="bg-white shadow d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                          onClick={() =>
                            navigate(`/special/${product.productid}`)
                          }
                        >
                          <i className="fa fa-eye"></i>
                        </div>

                        <div
                          className="bg-white shadow d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                          onClick={() => handleAddToWishlist(product)}
                        >
                          <i className="fa fa-heart"></i>
                        </div>

                        {/* <div
                          className="bg-white shadow d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                        >
                          <i className="fa fa-retweet"></i>
                        </div> */}
                      </div>
                    )}
                  </div>

                  {/* Bottom Info */}
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <div className="text-warning small">
                        {[...Array(4)].map((_, i) => (
                          <i
                            key={i}
                            className="fa fa-star me-1"
                            style={{
                              fontSize: window.innerWidth < 576 ? '16px' : ' ',
                            }}
                          ></i>
                        ))}
                        <i
                          className="fa fa-star-o"
                          style={{
                            fontSize: window.innerWidth < 576 ? '16px' : ' ',
                          }}
                        ></i>
                      </div>
                      <h6
                        className="fw-semibold mb-1"
                        style={{
                          fontWeight: '700',
                          color: '#444444',

                          fontSize: window.innerWidth < 576 ? '16px' : '15px',
                        }}
                      >
                        {(product.item_name || ' ')
                          .split(' ')
                          .slice(0, 2)
                          .join(' ')}
                      </h6>
                    </div>

                    <div className="text-end">
                      <div
                        className="text-muted text-decoration-line-through small"
                        style={{
                          fontSize: window.innerWidth < 576 ? '15px' : ' ',
                        }}
                      >
                        ₹{product.sale_price}
                      </div>
                      <div className="text-danger fw-bold fs-5">
                        <p
                          style={{
                            color: '#2690e4',
                            fontSize: window.innerWidth < 576 ? '15px' : ' ',
                          }}
                        >
                          ₹{product.mrp_price}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>
    </>
  )
}

export default SpecialProducts

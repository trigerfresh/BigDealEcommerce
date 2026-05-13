import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './download.jfif'
import { useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Trending_Products1 = () => {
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

  const settings = {
    dots: false,
    infinite: products.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    arrows: false,
  }

  return (
    <>
      <div className="title4">
        <h4>
          trending <span>product</span>
        </h4>
      </div>

      <section className="ratio_asos product section-big-pb-space">
        <div className="custom-container">
          <div className="row">
            <div className="col pr-0">
              <Slider
                key={sliderKey}
                ref={sliderRef}
                {...settings}
                className="product-slide-5 no-arrow"
              >
                {products.map((product, index) => (
                  <div key={index}>
                    <div className="product-box">
                      {/* IMAGE */}
                      <div className="product-imgbox">
                        <div className="product-front">
                          <Link to={`/special/${product.productid}`}>
                            <img
                              src={product.image1 || defaultImg}
                              className="img-fluid border p-1"
                              alt="product"
                              style={{ width: '300px', height: '250px' }}
                              onError={(e) => {
                                e.target.src = defaultImg
                              }}
                            />
                          </Link>
                        </div>

                        {/* <div className="product-back">
                          <Link to={`/special/${product.productid}`}>
                            <img
                              src={product.image1 || defaultImg}
                              className="img-fluid border p-1"
                              alt="product"
                              style={{ width: '300px', height: '250px' }}
                              onError={(e) => {
                                e.target.src = defaultImg
                              }}
                            />
                          </Link>
                        </div> */}

                        <div className="product-icon">
                          <Link
                            className="add-to-wish tooltip-left"
                            data-tippy-content="Add to Wishlist"
                            onClick={() => handleAddToWishlist(product)}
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
                              className="feather feather-heart"
                            >
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                          </Link>
                          <Link
                            to={`/special/${product.productid}`}
                            data-tippy-content="Quick View"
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
                              className="feather feather-eye"
                            >
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                              <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                          </Link>
                        </div>

                        <div className="on-sale4">on sale</div>
                        <div
                          className="new-label1"
                          style={{
                            background: '#fd7e14',
                          }}
                        >
                          50%
                        </div>
                      </div>

                      <div className="product-detail detail-center1">
                        <ul className="rating-star">
                          <li>
                            <i
                              className="fa fa-star"
                              style={{
                                fontSize:
                                  window.innerWidth < 576 ? '20px' : ' ',
                              }}
                            ></i>
                          </li>
                          <li>
                            <i
                              className="fa fa-star"
                              style={{
                                fontSize:
                                  window.innerWidth < 576 ? '20px' : ' ',
                              }}
                            ></i>
                          </li>
                          <li>
                            <i
                              className="fa fa-star"
                              style={{
                                fontSize:
                                  window.innerWidth < 576 ? '20px' : ' ',
                              }}
                            ></i>
                          </li>
                          <li>
                            <i
                              className="fa fa-star"
                              style={{
                                fontSize:
                                  window.innerWidth < 576 ? '20px' : ' ',
                              }}
                            ></i>
                          </li>
                          <li>
                            <i
                              className="fa fa-star"
                              style={{
                                fontSize:
                                  window.innerWidth < 576 ? '20px' : ' ',
                              }}
                            ></i>
                          </li>
                        </ul>
                        <a tabIndex="0">
                          <h6
                            style={{
                              fontSize: window.innerWidth < 576 ? '20px' : ' ',
                            }}
                          >
                            {product.item_name.split(' ').slice(0, 2).join(' ')}
                          </h6>
                        </a>
                        <span
                          className="detail-price"
                          style={{
                            fontSize: window.innerWidth < 576 ? '20px' : ' ',
                          }}
                        >
                          ₹{product.sale_price}
                          <span>₹{product.mrp_price}</span>
                        </span>
                      </div>

                      <div className="addtocart_btn">
                        <button
                          className="add-button add_cart tooltip-top"
                          data-tippy-content="Add to cart"
                          tabIndex="0"
                          onClick={() => handleAddToCart(product)}
                          disabled={Number(product.quantity || 0) <= 0}
                          title={
                            Number(product.quantity || 0) <= 0
                              ? 'Out of Stock'
                              : 'Add to cart'
                          }
                          style={{
                            backgroundColor: '#84b213',
                            width: '100%',
                            border: 'none',
                            padding: '8px',
                            color: '#ffff',
                            fontWeight: 'bold',

                            fontSize: window.innerWidth < 576 ? '20px' : ' ',

                            opacity:
                              Number(product.quantity || 0) <= 0 ? 0.3 : 1,
                            cursor:
                              Number(product.quantity || 0) <= 0
                                ? 'not-allowed'
                                : 'pointer',
                          }}
                        >
                          add to cart
                        </button>
                      </div>

                      {/* DETAILS */}
                      {/* <div className="product-detail detail-center1">
                        <h6>
                          {product.description
                            ?.replace(/<[^>]+>/g, '') // remove HTML
                            .slice(0, 40) || 'Product'}
                        </h6>

                        <span className="detail-price">
                          ₹{product.price || 0}
                        </span>
                      </div> */}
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

export default Trending_Products1

import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import axios from 'axios'
import defaultImg from './download.jfif'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../../context/CartContext'

const HotDealSection = () => {
  const [products, setProducts] = useState([])
  // const [banner, setBanner] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)

  const [loading, setLoading] = useState(true)
  const { fetchCart } = useCart()

  const navigate = useNavigate()

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [isTablet, setIsTablet] = useState(
    window.innerWidth > 768 && window.innerWidth <= 1024,
  )

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth

      setIsMobile(width < 768)
      setIsTablet(width > 768 && width <= 1024)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const fetchSpecialProducts = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/deals')
        setProducts(res.data.data)
      } catch (err) {
        console.error('Error fetching products:', err)
      }
    }
    fetchSpecialProducts()
  }, [])

  useEffect(() => {
    if (products.length > 0 && !selectedProduct) {
      setSelectedProduct(products[0])
    }
  }, [products])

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

  const firstTwoProducts = products.slice(0, 2)
  const groupedProducts = []
  for (let i = 0; i < products.length; i += 2) {
    groupedProducts.push(products.slice(i, i + 2))
  }

  const mainSliderSettings = {
    dots: false,
    infinite: products.length > 3,
    vertical: true,
    verticalSwiping: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,

    responsive: [
      {
        breakpoint: 768,
        settings: {
          vertical: true, // ✅ IMPORTANT
          verticalSwiping: true,
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          vertical: false,
          verticalSwiping: false,
          slidesToShow: 1,
        },
      },
    ],
  }

  const thumbSettings = {
    dots: false,
    infinite: true,
    vertical: true,
    verticalSwiping: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000, // ✅ important for autoplay
    speed: 500,
    responsive: [
      {
        breakpoint: 1024, // tablet
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768, // mobile
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480, // small mobile
        settings: {
          slidesToShow: 3,
        },
      },
    ],
  }
  return (
    <section className="section-pb-space ">
      <div className="custom-container">
        <div className="row layout-3-hotdeal">
          <div className="col-xl-2 col-lg-4 col-md-4 col-sm-6">
            <div className="media-banner banner-inverse border">
              <div className="media-banner-box">
                <div className="media-heading">
                  <h5>on sale</h5>
                </div>
              </div>
              {firstTwoProducts.map((product, index) => (
                <div
                  className="media-banner-box border"
                  key={product.id || index}
                >
                  <div className="media border" style={{ height: '110px' }}>
                    <Link to={`/newProduct/${product.productid}`} tabIndex="0">
                      <img
                        src={product.image1 || defaultImg}
                        className="img-fluid border ms-1"
                        alt="banner"
                        onError={(e) => {
                          e.currentTarget.src = defaultImg // fallback if image fails to load
                        }}
                      />
                    </Link>

                    <div className="media-body">
                      <div className="media-contant">
                        <div>
                          <div className="product-detail">
                            {/* ⭐ rating same */}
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

                            {/* ✅ Title from API */}
                            <a href="#" tabIndex="0">
                              <p>
                                {(product.item_name || ' ')
                                  .split(' ')
                                  .splice(0, 2)
                                  .join(' ')}
                              </p>
                            </a>

                            {/* ✅ Price (since API doesn't give price) */}
                            <h6>${product.mrp_price}</h6>
                          </div>

                          {/* ⚠️ cart section untouched */}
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
                              className="add-to-wish tooltip-top"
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

                            <a
                              className="tooltip-top add-to-wish"
                              onClick={() =>
                                navigate(`/deals/${product.productid}`)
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

                            <a href="#" className="tooltip-top">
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
              <div className="media-banner-box">
                <div
                  className="media-view"
                  style={{
                    display: 'flex',
                  }}
                >
                  <Link to={'/deals'}>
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

          <div className="col-xl-2 col-lg-4 col-md-4 col-sm-6">
            <div className="media-banner banner-inverse border">
              <div className="media-banner-box">
                <div className="media-heading">
                  <h5>on sale</h5>
                </div>
              </div>
              {firstTwoProducts.map((product, index) => (
                <div
                  className="media-banner-box border"
                  key={product.id || index}
                >
                  <div className="media" style={{ height: '110px' }}>
                    <Link to={`/newProduct/${product.productid}`} tabIndex="0">
                      <img
                        src={product.image1 || defaultImg}
                        className="img-fluid border ms-1"
                        alt="banner"
                        onError={(e) => {
                          e.currentTarget.src = defaultImg
                        }}
                      />
                    </Link>

                    <div className="media-body">
                      <div className="media-contant">
                        <div>
                          <div className="product-detail">
                            {/* ⭐ rating same */}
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

                            {/* ✅ Title from API */}
                            <a href="#" tabIndex="0">
                              <p>
                                {(product.item_name || ' ')
                                  .split(' ')
                                  .splice(0, 2)
                                  .join(' ')}
                              </p>
                            </a>

                            {/* ✅ Price (since API doesn't give price) */}
                            <h6>${product.mrp_price}</h6>
                          </div>

                          {/* ⚠️ cart section untouched */}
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
                              className="add-to-wish tooltip-top"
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

                            <a
                              className="tooltip-top add-to-wish"
                              onClick={() =>
                                navigate(`/deals/${product.productid}`)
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

                            <a href="#" className="tooltip-top">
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
              <div className="media-banner-box">
                <div
                  className="media-view"
                  style={{
                    display: 'flex',
                  }}
                >
                  <Link to={'/deals'}>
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

          <div className="col-xl-6 col-lg-12 col-md-12">
            <div className="hot-deal hotdeal-two">
              <div className="hot-deal-box">
                <div>
                  <div
                    style={{
                      width: '',
                      // display: 'inline-block',
                    }}
                  >
                    <div className="hot-deal-contain  hot-deal-contain1 hot-deal-banner-1">
                      <div className="hot-deal-heading">
                        <h3>today’s hot deal</h3>
                      </div>
                      <div className="row hot-deal-subcontain ">
                        <Slider {...mainSliderSettings}>
                          {/* SLIDE START */}
                          <div>
                            <div className="hot-deal-contain deal-abjust">
                              <div className="row hot-deal-subcontain align-items-center">
                                {/* MAIN IMAGE (col-lg-4) */}
                                <div className="col-lg-4 col-md-4">
                                  <div className="hotdeal-right-slick ">
                                    <div className="img-wrraper ">
                                      <div
                                        className="bg-size"
                                        style={{
                                          backgroundImage: `url(${
                                            selectedProduct?.image1 ||
                                            selectedProduct?.image2 ||
                                            selectedProduct?.image3 ||
                                            defaultImg
                                          })`,
                                          backgroundSize: 'cover',
                                          backgroundPosition: 'center',
                                          height: '200px',
                                          width: '200px',
                                          margin: '0',
                                          position: 'relative',
                                          left: isMobile ? '100px' : '-50px',
                                        }}
                                      ></div>
                                    </div>
                                  </div>
                                </div>

                                {/* CONTENT (col-lg-6) */}
                                <div
                                  className="col-lg-6 col-md-6"
                                  style={{
                                    display: 'flex',
                                    justifyContent: isMobile
                                      ? 'center'
                                      : 'start',
                                    alignItems: isMobile ? 'center' : 'start',
                                    textAlign: isMobile ? 'center' : 'start',
                                  }}
                                >
                                  <div className="hotdeal-right-slick ">
                                    <h5
                                      style={{
                                        color: '#000',
                                        paddingBottom: '5px',
                                        fontSize: '16px',
                                        marginBottom: '10px',
                                      }}
                                    >
                                      {selectedProduct?.item_name}
                                    </h5>

                                    <ul
                                      className="rating"
                                      style={{
                                        marginBottom: '10px',
                                      }}
                                    >
                                      {[...Array(5)].map((_, i) => (
                                        <li key={i}>
                                          <i className="fa fa-star"></i>
                                        </li>
                                      ))}
                                    </ul>

                                    <div
                                      className="mb-1"
                                      dangerouslySetInnerHTML={{
                                        __html:
                                          selectedProduct?.product_description
                                            .split(' ')
                                            .slice(0, 15)
                                            .join(' '),
                                      }}
                                    />

                                    <h6
                                      style={{
                                        paddingBottom: '5px',
                                        marginTop: '10px',
                                        fontWeight: '700',
                                        fontSize: '16px',
                                      }}
                                    >
                                      <span
                                        style={{
                                          color: '#ff6000',
                                          paddingRight: '10px',
                                        }}
                                      >
                                        ₹{selectedProduct?.mrp_price}{' '}
                                      </span>
                                      {/* <span> */}₹
                                      {selectedProduct?.sale_price}
                                      {/* </span> */}
                                    </h6>

                                    {/* <div className="timer">
                          <p>EXPIRED</p>
                        </div> */}

                                    <Link
                                      to={`/special/${selectedProduct?.productid}`}
                                      className="btn btn-normal btn-md"
                                      style={{
                                        borderRadius: '10px',
                                        marginTop: '10px',
                                      }}
                                    >
                                      shop now
                                    </Link>
                                  </div>
                                </div>

                                {/* RIGHT THUMBS VERTICAL SLIDER (col-md-2) */}
                                <div className="col-md-2">
                                  <div
                                    className="hotdeal-right-nav"
                                    style={{
                                      height: isMobile ? '400px' : '220px',
                                      display: 'flex',
                                      justifyContent: 'center',
                                      alignItems: 'center',
                                    }}
                                  >
                                    <div style={{ width: '130px' }}>
                                      <Slider {...thumbSettings}>
                                        {products.map((item, index) => {
                                          const images = [
                                            item.image1,
                                            item.image2,
                                            item.image3,
                                            item.image4,
                                          ].filter(Boolean)

                                          return images.map((img, i) => (
                                            <div
                                              className="p-1"
                                              key={index + '-' + i}
                                            >
                                              <div>
                                                <img
                                                  src={img || defaultImg}
                                                  className="img-fluid"
                                                  style={{
                                                    height: '105px',
                                                    width: '100%',
                                                    objectFit: 'cover',
                                                    cursor: 'pointer',
                                                    marginLeft: '10%',
                                                  }}
                                                  className=""
                                                  alt=""
                                                  onClick={() =>
                                                    setSelectedProduct(item)
                                                  }
                                                  onError={(e) => {
                                                    e.currentTarget.src =
                                                      defaultImg
                                                  }}
                                                />
                                              </div>
                                            </div>
                                          ))
                                        })}
                                      </Slider>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* SLIDE END */}
                        </Slider>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xl-2 col-lg-4 col-md-4 col-sm-6">
            <div className="media-banner banner-inverse border">
              <div className="media-banner-box">
                <div className="media-heading">
                  <h5>on sale</h5>
                </div>
              </div>
              {firstTwoProducts.map((product, index) => (
                <div
                  className="media-banner-box border"
                  key={product.id || index}
                >
                  <div className="media" style={{ height: '110px' }}>
                    <Link to={`/newProduct/${product.productid}`} tabIndex="0">
                      <img
                        src={product.image1 || defaultImg}
                        className="img-fluid border ms-1"
                        alt="banner"
                      />
                    </Link>

                    <div className="media-body">
                      <div className="media-contant">
                        <div>
                          <div className="product-detail">
                            {/* ⭐ rating same */}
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

                            {/* ✅ Title from API */}
                            <a href="#" tabIndex="0">
                              <p>
                                {(product.item_name || ' ')
                                  .split(' ')
                                  .splice(0, 2)
                                  .join(' ')}
                              </p>
                            </a>

                            {/* ✅ Price (since API doesn't give price) */}
                            <h6>${product.mrp_price}</h6>
                          </div>

                          {/* ⚠️ cart section untouched */}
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
                              className="add-to-wish tooltip-top"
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

                            <a
                              className="tooltip-top add-to-wish"
                              onClick={() =>
                                navigate(`/deals/${product.productid}`)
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

                            <a href="#" className="tooltip-top">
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
              <div className="media-banner-box">
                <div
                  className="media-view"
                  style={{
                    display: 'flex',
                  }}
                >
                  <Link to={'/deals'}>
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
        </div>
      </div>
    </section>
  )
}

export default HotDealSection

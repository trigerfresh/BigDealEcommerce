import React, { useState, useEffect } from 'react'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Slider from 'react-slick'
import axios from 'axios'
import defaultImg from './download.jfif'
import { useCart } from '../../context/CartContext'
import { useNavigate, Link } from 'react-router-dom'

const Media_Banner = () => {
  const [products, setProducts] = useState([])
  const [banner, setBanner] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  const { fetchCart } = useCart()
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

  const [hoveredBanner, setHoveredBanner] = useState(null)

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

  // For on sale
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },

      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          width: '100%',
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  }

  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    // zIndex: 5,

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',

    opacity: isHovered ? 1 : 0,
    visibility: isHovered ? 'visible' : 'hidden',

    transition: 'all 0.4s ease-in-out',

    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    cursor: 'pointer',
  })

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/special')
        const data = await res.json()

        const shuffled = [...data.data].sort(() => 0.5 - Math.random())

        const limitedProducts = shuffled.slice(0, 4)

        setProducts(limitedProducts)
        if (limitedProducts.length > 0) setSelectedProduct(limitedProducts[0])
      } catch (err) {
        console.error('Error fetching special products:', err)
      }
    }

    fetchProducts()
  }, [])

  // For 2 products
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

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setBanner((data?.data || []).slice(4, 6))
      })
      .catch((err) => console.error('Error fetching banners: ', err))
  }, [])

  const banner1 = banner[0]

  const groupedProducts = []
  for (let i = 0; i < products.length; i += 2) {
    groupedProducts.push(products.slice(i, i + 2))
  }
  return (
    <section className=" b-g-white section-big-pt-space">
      <div
        className="container"
        // style={{
        //   paddingLeft: '12px',
        //   paddingRight: '12px',
        // }}
      >
        <div
          className="row hot-1"
          style={
            {
              // margin: '10px',
              // marginRight: '12px',
            }
          }
        >
          <div
            className="col-lg-3 col-sm-6 col-12"
            style={{ paddingRight: '0px' }}
          >
            <div className="slide-1 no-arrow">
              <Slider {...settings}>
                {groupedProducts.map((group, index) => (
                  <div key={index}>
                    <div
                      style={{
                        width: '100%',
                        display: 'inline-block',
                        minHeight: '300px',
                      }}
                    >
                      <div className="media-banner">
                        <div className="media-banner-box">
                          <div
                            className="media-heading"
                            style={{
                              fontSize: isMobile ? '30px' : '',
                            }}
                          >
                            <h5>on sale</h5>
                          </div>
                        </div>

                        {/* Grouped products map (2 items per slide) */}
                        {group.map((product, index) => (
                          <div
                            className="media-banner-box "
                            key={product.id || product._id || index}
                            style={{
                              height: '140px',
                              width: isMobile ? '420px' : '200px',
                            }}
                          >
                            <div className="media border p-2">
                              <a href="#" tabIndex="0">
                                <img
                                  src={product.image1 || defaultImg}
                                  className="img-fluid"
                                  alt={(product.title || '')
                                    .split(' ')
                                    .slice(0, 2)
                                    .join(' ')}
                                  onError={(e) => {
                                    e.target.src = defaultImg
                                  }}
                                  style={{
                                    height: '90px', // 🔥 same height for all
                                    width: '60px',
                                    objectFit: 'cover', // 🔥 image crop hogi but stretch nahi hogi
                                  }}
                                />
                              </a>

                              <div className="media-body">
                                <div className="media-contant">
                                  <div>
                                    <div className="product-detail">
                                      <ul className="rating">
                                        <li
                                          style={{
                                            fontSize: isMobile ? '20px' : '',
                                          }}
                                        >
                                          <i className="fa fa-star"></i>
                                        </li>
                                        <li
                                          style={{
                                            fontSize: isMobile ? '20px' : '',
                                          }}
                                        >
                                          <i className="fa fa-star"></i>
                                        </li>
                                        <li
                                          style={{
                                            fontSize: isMobile ? '20px' : '',
                                          }}
                                        >
                                          <i className="fa fa-star"></i>
                                        </li>
                                        <li
                                          style={{
                                            fontSize: isMobile ? '20px' : '',
                                          }}
                                        >
                                          <i className="fa fa-star"></i>
                                        </li>
                                        <li
                                          style={{
                                            fontSize: isMobile ? '20px' : '',
                                          }}
                                        >
                                          <i className="fa fa-star-o"></i>
                                        </li>
                                      </ul>
                                      <a href="#" tabIndex="0">
                                        <p
                                          style={{
                                            fontSize: isMobile ? '20px' : '',
                                          }}
                                        >
                                          {(product.item_name || '')
                                            .split(' ')
                                            .slice(0, 2)
                                            .join(' ')}
                                        </p>
                                      </a>
                                      <h6
                                        style={{
                                          fontSize: isMobile ? '20px' : '',
                                        }}
                                      >
                                        ₹{product.mrp_price || '0.00'}
                                      </h6>
                                    </div>

                                    <div className="cart-info">
                                      <button
                                        className="tooltip-top"
                                        data-tippy-content="Add to cart"
                                        tabIndex="-1"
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
                                          <circle
                                            cx="20"
                                            cy="21"
                                            r="1"
                                          ></circle>
                                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                                        </svg>{' '}
                                      </button>
                                      <a
                                        className="add-to-wish tooltip-top"
                                        data-tippy-content="Add to Wishlist"
                                        tabIndex="-1"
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
                                          className="feather feather-heart add-to-wish"
                                        >
                                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                        </svg>
                                      </a>
                                      <Link
                                        to={`/deals/${product.productid}`}
                                        // data-bs-toggle="modal"
                                        // data-bs-target="#quick-view"
                                        // className="tooltip-top"
                                        // data-tippy-content="Quick View"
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
                                          <circle
                                            cx="12"
                                            cy="12"
                                            r="3"
                                          ></circle>
                                        </svg>
                                      </Link>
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
                              // justifyContent: 'center',
                              // alignItems: 'center',
                              // padding: isMobile ? '12px 0' : '',
                              // marginTop: isMobile ? '10px' : '',
                            }}
                          >
                            <Link to={'/deals'}>
                              <h5
                                style={{
                                  fontSize: isMobile ? '20px' : '',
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
                ))}
              </Slider>
            </div>
          </div>

          {banner1 && (
            <div
              className="col-lg-2 col-md-4 col-sm-12 col-12 border "
              style={{
                position: 'relative',
                overflow: 'hidden',
                // marginTop: isMobile ? '15px' : '0px',
                // padding: '0px',
              }}
              onMouseEnter={() => setHoveredBanner(1)}
              onMouseLeave={() => setHoveredBanner(null)}
            >
              <Link to={banner1.url || '#'}>
                <div
                  className="Jewellery-banner bg-size"
                  style={{
                    backgroundImage: `url(${banner1.image || defaultImg})`,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    width: '100%',
                    height: isMobile ? '150px' : '420px',
                    minHeight: '150px',
                    borderRadius: '10px',
                  }}
                ></div>
              </Link>

              <div
                className="Jewellery-banner-contian"
                style={overlayStyle(hoveredBanner === 1)}
              >
                <h5
                  style={{
                    color: banner1.title_color,
                    fontSize: isMobile ? '30px' : '',
                  }}
                >
                  {banner1.title}
                </h5>

                <h6
                  style={{
                    color: banner1.title_color,
                    fontSize: isMobile ? '30px' : '',
                  }}
                >
                  Jewellery
                </h6>

                <div
                  className="shop"
                  style={{
                    fontSize: isMobile ? '20px' : '',
                  }}
                >
                  <Link to={banner1.url || '#'}>
                    shop now <i className="fa fa-arrow-circle-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          )}

          <div className="col-lg-7  col-sm-12 col-12 border">
            <Slider {...mainSliderSettings}>
              {/* SLIDE START */}
              <div>
                <div className="hot-deal-contain deal-abjust b-g-white1">
                  <div className="row hot-deal-subcontain align-items-center">
                    {/* MAIN IMAGE (col-lg-4) */}
                    <div className="col-lg-4 col-md-4">
                      <div className="hotdeal-right-slick ">
                        <div className="img-wrraper">
                          <div
                            className="bg-size border"
                            style={{
                              backgroundImage: `url(${
                                selectedProduct?.image1 ||
                                selectedProduct?.image2 ||
                                selectedProduct?.image3 ||
                                defaultImg
                              })`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                              height: '280px',
                              width: '200px',
                              margin: '15px auto',
                              // marginLeft: '10px',
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* CONTENT (col-lg-6) */}
                    <div
                      className="col-lg-6 col-md-6 p-3"
                      style={{
                        display: 'flex',
                        justifyContent: isMobile
                          ? 'center'
                          : isTablet
                            ? 'start'
                            : 'start',
                        alignItems: isMobile
                          ? 'center'
                          : isTablet
                            ? 'start'
                            : 'start',
                        textAlign: isMobile
                          ? 'center'
                          : isTablet
                            ? 'start'
                            : 'start',
                        position: 'relative',
                        left: isMobile ? '-1%' : isTablet ? '0px' : '25px',
                      }}
                    >
                      <div className="hotdeal-right-slick ">
                        <h5
                          style={{
                            color: '#000',
                            paddingBottom: '5px',
                            fontSize: isMobile ? '20px' : '16px',
                            marginBottom: '10px',
                          }}
                        >
                          {selectedProduct?.item_name
                            .split(' ')
                            .slice(0, 2)
                            .join(' ')}
                        </h5>

                        <ul
                          className="rating"
                          style={{
                            marginBottom: '10px',
                          }}
                        >
                          {[...Array(5)].map((_, i) => (
                            <li key={i}>
                              <i
                                className="fa fa-star"
                                style={{ color: 'gold' }}
                              ></i>
                            </li>
                          ))}
                        </ul>

                        <div
                          className="mb-1"
                          style={{
                            fontSize: isMobile ? '18px' : '',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: selectedProduct?.product_description,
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
                            style={{ color: '#ff6000', paddingRight: '10px' }}
                          >
                            ₹{selectedProduct?.mrp_price}{' '}
                          </span>
                          <span>₹{selectedProduct?.sale_price}</span>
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
                          height: '400px',
                          display: 'flex',
                          justifyContent: 'center',
                        }}
                      >
                        <div style={{ width: '120px' }}>
                          <Slider {...thumbSettings}>
                            {products.map((item, index) => {
                              const images = [
                                item.image1,
                                item.image2,
                                item.image3,
                                item.image4,
                              ].filter(Boolean)

                              return images.map((img, i) => (
                                <div className="p-1" key={index + '-' + i}>
                                  <div>
                                    <img
                                      src={img || defaultImg}
                                      className="img-fluid"
                                      style={{
                                        height: '105px',
                                        width: isTablet ? '0px' : '100%',
                                        objectFit: 'cover',
                                        cursor: 'pointer',
                                        marginLeft: '10%',
                                      }}
                                      className="border m-1"
                                      alt=""
                                      onClick={() => setSelectedProduct(item)}
                                      onError={(e) => {
                                        e.currentTarget.src = defaultImg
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
    </section>
  )
}

export default Media_Banner
//Slider added to the 3 images layout 2

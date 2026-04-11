import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Products = () => {
  const [specialProducts, setSpecialProducts] = useState([])
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [featured, setFeatured] = useState([])
  const [dealsProducts, setDeals] = useState([])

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

  // ✅ MAIN SLIDER (COLUMNS SLIDER)
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768, // 👈 Tablet
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 576, // 👈 Mobile
        settings: {
          slidesToShow: 1, // ✅ ONLY 1 COLUMN
          slidesToScroll: 1,
          arrows: false, // 👈 optional (mobile clean UI)
          dots: true, // 👈 optional (indicator dots)
        },
      },
    ],
  }

  // ✅ SINGLE COLUMN UI (ONLY 2 PRODUCTS)
  const renderProducts = (title, products) => (
    <div style={{ padding: '0 5px' }}>
      <div className="media-banner">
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
            <div className="media" style={{ alignItems: 'center' }}>
              {/* IMAGE */}
              <a href="#">
                <div
                  style={{
                    width: '120px',
                    height: '120px',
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
                      <p>{product.title}</p>
                      <h6>${product.price || '0.00'}</h6>
                    </div>

                    <div className="cart-info">
                      <button
                        className="tooltip-top"
                        data-tippy-content="Add to cart"
                        // onclick="openCart()"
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
                        href="#"
                        className="add-to-wish tooltip-top"
                        data-tippy-content="Add to Wishlist"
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
                          className="feather feather-heart add-to-wish"
                        >
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                      </a>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#quick-view"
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
                      </a>
                      <a
                        href="compare.html"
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
          <div className="media-view">
            <h5>View More</h5>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <section className="section-big-py-space b-g-white">
      <div className="container p-0">
        {/* ✅ SLIDER START */}
        <Slider {...settings}>
          {renderProducts('Special Offer', specialProducts)}
          {renderProducts('New Products', featuredProducts)}
          {renderProducts('Deals Offer', dealsProducts)}
          {renderProducts('Featured Products', featured)}
        </Slider>
      </div>
    </section>
  )
}

export default Products

import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './cat_1.jpg'

const Trending_Products1 = () => {
  const [products, setProducts] = useState([])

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

        console.log('Special Products:', data)
      } catch (err) {
        console.error('Error while fetching data : ', err)
      }
    }

    fetchProducts()
  }, [])

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 576, settings: { slidesToShow: 2 } },
    ],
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
              <Slider {...settings} className="product-slide-5 no-arrow">
                {products.map((product, index) => (
                  <div key={index}>
                    <div className="product-box">
                      {/* IMAGE */}
                      <div className="product-imgbox">
                        <div className="product-front">
                          <img
                            src={product.image1 || defaultImg}
                            className="img-fluid"
                            alt="product"
                            style={{ width: '300px', height: '250px' }}
                            onError={(e) => {
                              e.target.src = defaultImg
                            }}
                          />
                        </div>

                        <div className="product-back">
                          <img
                            src={product.image2 || defaultImg}
                            className="img-fluid"
                            alt="product"
                            style={{ width: '300px', height: '250px' }}
                            onError={(e) => {
                              e.target.src = defaultImg
                            }}
                          />
                        </div>

                        <div className="product-icon">
                          <a
                            href="#"
                            className="add-to-wish tooltip-left"
                            data-tippy-content="Add to Wishlist"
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
                          </a>
                          <a
                            href="#"
                            data-bs-toggle="modal"
                            data-bs-target="#quick-view"
                            className="tooltip-left"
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
                          </a>
                          <a
                            href="compare.html"
                            className="tooltip-left"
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
                            <i className="fa fa-star"></i>
                          </li>
                        </ul>
                        <a href="product-page(left-sidebar).html" tabIndex="0">
                          <h6>fresh papaya</h6>
                        </a>
                        <span className="detail-price">
                          $60.21<span>$55.00</span>
                        </span>
                      </div>

                      <div className="addtocart_btn">
                        <button
                          className="add-button add_cart tooltip-top"
                          data-tippy-content="Add to cart"
                          tabIndex="0"
                          style={{
                            backgroundColor: '#84b213',
                            width: '100%',
                            border: 'none',
                            padding: '8px',
                            color: '#ffff',
                            fontWeight: 'bold',
                            fontSize: '15px',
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

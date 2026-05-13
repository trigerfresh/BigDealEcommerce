import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { Link, useLocation } from 'react-router-dom'

const Category_Products = () => {
  const [categories, setCategories] = useState([])
  const [activeCategoryId, setActiveCategoryId] = useState(null)
  const [activeCategory, setActiveCategory] = useState(null)

  const location = useLocation()
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
  const sliderRef = useRef(null)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 2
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

  const tabSliderSettings = {
    dots: false,
    arrows: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  const productSliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  }

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/categories')
        const data = res.data?.data || res.data || []
        setCategories(data)

        if (data.length > 0) {
          const firstCat = data[0]
          setActiveCategoryId(firstCat.id)
          // setActiveCategoryImage(firstCat.image)
          if (data.length > 0) {
            setActiveCategory(data[0])
          }
        }
      } catch (err) {
        console.error(err)
      }
    }
    fetchCategories()
  }, [])

  const handleCategoryClick = (cat) => {
    setActiveCategoryId(cat.id)
    // setActiveCategoryImage(cat.image)
    setActiveCategory(cat)
  }

  return (
    <>
      <section className="section-big-pb-space ratio_40 pb-10">
        <section className="section-py-space">
          <div className="tab-product-main">
            <div className="tab-prodcut-contain">
              <ul className="tabs tab-title">
                <Slider key={sliderKey} ref={sliderRef} {...tabSliderSettings}>
                  {categories.map((cat) => (
                    <li
                      key={cat.id}
                      className={activeCategoryId === cat.id ? 'current' : ''}
                    >
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault()
                          handleCategoryClick(cat)
                        }}
                      >
                        {cat.primary_categories_name}
                      </a>
                    </li>
                  ))}
                </Slider>
              </ul>
            </div>
          </div>
        </section>

        <div className="custom-container product">
          <div className="row">
            <div className="col pr-0">
              <div className="theme-tab product tab-abjust">
                <div className="tab-content-cls">
                  <div
                    id="tab-1"
                    className="tab-content active default"
                    style={{ display: 'block' }}
                  >
                    <div className="product-slide-6 product-m no-arrow slick-initialized slick-slider ">
                      <Slider
                        key={'product-' + location.pathname}
                        {...productSliderSettings}
                      >
                        <div>
                          <div
                            style={{
                              // width: '100%',
                              // display: 'inline-block',
                              display: 'flex',
                              justifyContent: 'center',
                            }}
                          >
                            <div
                              className="product-box "
                              // style={{
                              //   position: 'relative',
                              // }}
                            >
                              <div className="product-imgbox">
                                <div className="product-front border">
                                  <Link
                                    to={`/category/${encodeURIComponent(activeCategory?.primary_categories_name)}`}
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'center',
                                      alignItems: 'center',
                                      textDecoration: 'none',
                                      width: isMobile ? '200px' : '100%',
                                      height: isMobile ? '180px' : '250px',
                                      margin: '0 auto',
                                      overflow: 'hidden',
                                      border: '1px solid gray',
                                      borderRadius: '10px',
                                      background: '#fff',
                                      position: 'relative',
                                    }}
                                    tabIndex="-1"
                                  >
                                    <img
                                      src={activeCategory?.image}
                                      className="img-fluid  "
                                      alt="product"
                                    />
                                  </Link>
                                </div>
                                {/* <div className="product-back">
                                  <a
                                    href="product-page(left-sidebar).html"
                                    tabIndex="-1"
                                  >
                                    <img
                                      src={
                                        activeCategoryImage ||
                                        'http://localhost:4000/assets/img/cat_1.jpg'
                                      }
                                      className="img-fluid  "
                                      alt="product"
                                      onError={(e) => {
                                        e.currentTarget.src =
                                          'http://localhost:4000/assets/img/cat_1.jpg'
                                      }}
                                    />
                                  </a>
                                </div> */}
                                {/* <div className="product-icon">
                                  <button
                                    // onclick="openCart()"
                                    className="tooltip-left"
                                    data-tippy-content="Add to cart"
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
                                      className="feather feather-shopping-cart"
                                    >
                                      <circle cx="9" cy="21" r="1"></circle>
                                      <circle cx="20" cy="21" r="1"></circle>
                                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                                    </svg>
                                  </button>
                                  <a
                                    href="#"
                                    className="add-to-wish tooltip-left"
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
                                    className="tooltip-left"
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
                                </div> */}
                              </div>
                              <div className="product-detail">
                                <div className="detail-title">
                                  <div
                                    className="detail-left"
                                    style={{
                                      textAlign: 'center',
                                      width: '100%',
                                    }}
                                  >
                                    {/* <div className="rating-star">
                                      <i className="fa fa-star"></i>
                                      <i className="fa fa-star"></i>
                                      <i className="fa fa-star"></i>
                                      <i className="fa fa-star"></i>
                                      <i className="fa fa-star"></i>
                                    </div> */}
                                    <Link
                                      to={`/category/${encodeURIComponent(activeCategory?.primary_categories_name)}`}
                                      tabIndex="-1"
                                    >
                                      <h6
                                        className="price-title p-1"
                                        style={{
                                          fontSize:
                                            window.innerWidth < 576
                                              ? '20px'
                                              : ' ',
                                        }}
                                      >
                                        {
                                          activeCategory?.primary_categories_name
                                        }
                                      </h6>
                                    </Link>
                                  </div>
                                  {/* <div className="detail-right">
                                    <div className="check-price">$ 150.21</div>
                                    <div className="price">
                                      <div className="price">$ 90.05</div>
                                    </div>
                                  </div> */}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Slider>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Category_Products

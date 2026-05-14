import React, { useEffect, useRef, useState } from 'react'
import defaultImg from './11.jpg'
import axios from 'axios'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { Link } from 'react-router-dom'

const Tab_Products = () => {
  const [categories, setCategories] = useState([])
  const [activeCategoryId, setActiveCategoryId] = useState(null)
  const [activeCategoryImage, setActiveCategoryImage] = useState(defaultImg)
  const [activeCategory, setActiveCategory] = useState(null)

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
  const sliderRef = useRef(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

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

  const tabSliderSettings = {
    dots: false,
    arrows: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1, // single image per slide
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 2 } },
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
          setActiveCategoryImage(firstCat.image)
          setActiveCategory(firstCat)
        }
      } catch (err) {
        console.error(err)
      }
    }

    fetchCategories()
  }, [])

  const handleCategoryClick = (cat) => {
    setActiveCategoryId(cat.id)
    setActiveCategoryImage(cat.image) // ✅ click pe image change
  }

  const handleClick = (cat) => {
    setActiveCategoryId(cat.id)
    setActiveCategory(cat) // ✅
  }

  return (
    <>
      <section className="section-pt-space ">
        <div className="tab-product-main border">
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

      <section className="section-py-space ratio_square product">
        <div className="custom-container">
          <div className="row">
            <div className="col pr-0">
              <div className="theme-tab product no-arrow">
                <div className="tab-content-cls ">
                  {/* Slider start */}
                  <Slider {...settings}>
                    <div>
                      <Link
                        to={`/category/${encodeURIComponent(activeCategory?.primary_categories_name)}`}
                      >
                        <div style={{ display: 'inline-block' }}>
                          <div className="product-box">
                            <div className="product-imgbox">
                              <div className="product-front border">
                                <a href="#">
                                  <img
                                    src={activeCategoryImage}
                                    className="img-fluid"
                                    alt="category"
                                    style={{ width: '250px', height: '250px' }}
                                  />
                                </a>
                              </div>
                              <div className="product-back">
                                <a href="#">
                                  <img
                                    src={activeCategoryImage}
                                    className="img-fluid"
                                    alt="category"
                                    style={{ width: '250px', height: '250px' }}
                                  />
                                </a>
                              </div>
                              <div className="new-label3">
                                <div>new</div>
                              </div>
                              <div className="on-sale3">on sale</div>
                            </div>

                            <div className="product-detail detail-center detail-inverse">
                              <div className="detail-title">
                                <div className="detail-left">
                                  {/* <div className="rating-star">
                                    <i className="fa fa-star"></i>{' '}
                                    <i className="fa fa-star"></i>{' '}
                                    <i className="fa fa-star"></i>{' '}
                                    <i className="fa fa-star"></i>{' '}
                                    <i className="fa fa-star"></i>
                                  </div> */}
                                  <a href="#">
                                    <h6 className="price-title">
                                      {activeCategory?.primary_categories_name}
                                    </h6>
                                  </a>
                                </div>
                                {/* <div className="detail-right">
                                  <div className="check-price">
                                    ₹{activeCategoryImage.oldPrice || 90}
                                  </div> */}
                                {/* <div className="price">
                                    <div className="price">
                                      ₹{activeCategoryImage.price || 100}
                                    </div>
                                  </div> */}
                                {/* </div> */}
                              </div>
                              <div className="icon-detail">
                                {/* <button
                                  className="tooltip-top"
                                  data-tippy-content="Add to cart"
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
                                  className="add-to-wish tooltip-top"
                                  data-tippy-content="Add to Wishlist"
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
                                  className="tooltip-top"
                                  data-tippy-content="Quick View"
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
                                </a> */}

                                <h6
                                  style={{
                                    position: 'relative',
                                    top: '0px',
                                    display: isMobile ? 'none' : 'block',
                                    fontWeight: 'bold',
                                  }}
                                >
                                  Shop Now
                                </h6>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </Slider>
                  {/* Slider end */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Tab_Products

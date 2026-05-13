import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import axios from 'axios'
import defaultImg from './cat_1.jpg'
import { Link, useLocation } from 'react-router-dom'

const Category_Products = () => {
  const [categories, setCategories] = useState([])
  const [activeCategoryId, setActiveCategoryId] = useState(null)
  const [activeCategoryImage, setActiveCategoryImage] = useState(defaultImg)
  const [activeCategory, setActiveCategory] = useState(null)

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
  const sliderRef = useRef(null)

  const location = useLocation()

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
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    arrows: false,
  }

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1, // single image per slide
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
  }

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:2600/api/categories')
        const apiData = response.data?.data || response.data || []
        setCategories(apiData)

        if (apiData.length > 0) {
          const firstCat = apiData[0]
          setActiveCategoryId(firstCat.id)
          setActiveCategory(firstCat)
        }
      } catch (err) {
        console.error('Error fetching categories : ', err)
      }
    }
    fetchCategories()
  }, [])

  const handleCategoryClick = (cat) => {
    setActiveCategoryId(cat.id)
    setActiveCategory(cat)
  }

  return (
    <>
      <section className="section-py-space">
        <div className="tab-product-main">
          <div className="tab-prod  cut-contain">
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
                      style={{
                        display: 'inline-block',
                        padding: '20px 50px',
                        marginTop: '20px',
                        color: '#fd7e14',
                        textTransform: 'uppercase',
                        fontWeight: 700,
                        borderTop:
                          activeCategoryId === cat.id
                            ? '5px solid #fd7e14'
                            : '5px solid transparent',
                        transition: 'all 0.3s ease', // Smooth effect ke liye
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

      <section className=" ratio_asos product  section-big-pb-space">
        <div className="custom-container  addtocart_count ">
          <div className="row">
            <div className="col pr-0">
              <div className="theme-tab product ">
                <div className="tab-content-cls">
                  <div
                    id="tab-1"
                    className="tab-content active default"
                    style={{ display: 'block' }}
                  >
                    <Slider
                      {...settings}
                      className="product-slide-5 product-m no-arrow slick-initialized slick-slider"
                    >
                      <div className="">
                        <div
                          className=""
                          style={{
                            opacity: 1,
                            width: '1210px',
                            transform: 'translate3d(0px, 0px, 0px)',
                          }}
                        >
                          <div
                            className=""
                            data-slick-index="0"
                            aria-hidden="false"
                            style={{ width: '242px' }}
                          >
                            <div>
                              <div
                                style={{
                                  width: '100%',
                                  display: 'inline-block',
                                }}
                              >
                                <div className="product-box ">
                                  <div className="product-imgbox">
                                    <div className="product-front">
                                      <Link
                                        to={`/category/${encodeURIComponent(activeCategory?.primary_categories_name || '')}`}
                                      >
                                        <img
                                          src={
                                            activeCategory?.image || defaultImg
                                          }
                                          className="img-fluid border p-2"
                                          alt="category"
                                          onError={(e) => {
                                            e.target.src = defaultImg
                                          }}
                                        />
                                      </Link>
                                    </div>
                                  </div>
                                  <div className="product-detail detail-center1">
                                    <Link
                                      to={`/category/${encodeURIComponent(activeCategory?.primary_categories_name || '')}`}
                                    >
                                      <h6
                                        style={{
                                          fontSize: window.innerWidth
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
                                </div>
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
      </section>
    </>
  )
}

export default Category_Products

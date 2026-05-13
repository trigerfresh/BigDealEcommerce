import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import defaultImg from './cat_1.jpg'
import axios from 'axios'
import { useLocation, Link } from 'react-router-dom'

const CategoryProducts = () => {
  const [activeTab, setActiveTab] = useState('')
  const [allData, setAllData] = useState([])
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
  const sliderRef = useRef(null)

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 2
    if (width < 768) return 2
    if (width < 992) return 2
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

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/categories')

        // ✅ axios data
        const data = res.data.data

        setAllData(data)

        if (data.length > 0) {
          setActiveTab(data[0].primary_categories_name)
        }
      } catch (err) {
        console.error('Error fetching categories:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  // ✅ Select only one category
  const selectedCategory = allData.find(
    (item) => item.primary_categories_name === activeTab,
  )

  // Category Slider Settings (unchanged)
  const categorySliderSettings = {
    dots: false,
    arrows: false,
    infinite: activeTab.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  const productSliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1, // one product at a time
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  }

  return (
    <>
      {/* CATEGORY SLIDER */}
      <section className="tab-product-main tab-second">
        <div className="tab-prodcut-contain">
          <div className="custom-container">
            <Slider
              key={sliderKey}
              ref={sliderRef}
              {...categorySliderSettings}
              className="category-slider"
            >
              {allData.map((category) => (
                <div key={category.id}>
                  <ul className="tabs tab-title">
                    <li
                      className={
                        activeTab === category.primary_categories_name
                          ? 'current'
                          : ''
                      }
                    >
                      <a
                        href="#!"
                        onClick={(e) => {
                          e.preventDefault()
                          setActiveTab(category.primary_categories_name)
                        }}
                        style={{
                          fontFamily: "'PT Sans', sans-serif",
                          // fontSize: window.innerWidth < 992 ? '30px' : '',
                        }}
                      >
                        {category.primary_categories_name}
                      </a>
                    </li>
                  </ul>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>
      {/* PRODUCT DISPLAY (ONLY ONE) */}
      <section className="section-big-py-space">
        <div className="custom-container">
          <div className="row">
            <div className="col-12 p-2">
              {loading ? (
                <div className="text-center">Loading...</div>
              ) : selectedCategory ? (
                <Slider {...productSliderSettings}>
                  {/* Each slide */}
                  <div>
                    <div className="product-box3 mb-2">
                      <div className="media">
                        <div className="img-wrapper">
                          <Link
                            to={`/category/${encodeURIComponent(
                              selectedCategory.primary_categories_name,
                            )}`}
                          >
                            <img
                              className="img-fluid border p-2"
                              src={selectedCategory.image}
                              alt={selectedCategory.primary_categories_name}
                              onError={(e) => {
                                e.target.src = defaultImg
                              }}
                              style={{
                                width: '200px',
                                height: '200px',
                                objectFit: 'cover',
                              }}
                            />
                          </Link>
                        </div>

                        <div className="media-body ms-3">
                          <div className="product-detail">
                            <div
                              className="product-category"
                              style={{
                                fontFamily: "'PT Sans', sans-serif",
                                // fontSize: window.innerWidth < 992 ? '30px' : '',
                              }}
                            >
                              {selectedCategory.primary_categories_name}
                            </div>

                            <h3
                              style={{
                                fontFamily: "'PT Sans', sans-serif",
                                // fontSize: window.innerWidth < 992 ? '30px' : '',
                              }}
                            >
                              {selectedCategory.primary_categories_name}
                            </h3>

                            {/* <p style={{ fontFamily: "'PT Sans', sans-serif" }}>
                              {selectedCategory.description}
                            </p> */}

                            <Link
                              to={`/category/${encodeURIComponent(
                                selectedCategory.primary_categories_name,
                              )}`}
                              className="btn btn-rounded btn-sm"
                              style={{
                                fontFamily: "'PT Sans', sans-serif",
                                // fontSize: window.innerWidth < 992 ? '30px' : '',
                              }}
                            >
                              Shop Now
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Slider>
              ) : (
                <div className="text-center">No data found</div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default CategoryProducts
//Home slide

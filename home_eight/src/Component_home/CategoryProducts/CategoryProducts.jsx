import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import defaultImg from './cat_1.jpg'
import axios from 'axios'
import { useLocation } from 'react-router-dom'

const CategoryProducts = () => {
  const [activeTab, setActiveTab] = useState('')
  const [allData, setAllData] = useState([])
  const [loading, setLoading] = useState(true)
  const [showSlider, setShowSlider] = useState(false) // ✅ NEW

  const location = useLocation()
  const categoryRef = useRef(null)
  const productRef = useRef(null)

  // ✅ fetch data
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/categories')
        const data = res.data.data || []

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

  // ✅ DELAYED MOUNT FIX (MOST IMPORTANT)
  useEffect(() => {
    if (!loading && allData.length > 0) {
      const timer = setTimeout(() => {
        setShowSlider(true)
      }, 200)

      return () => clearTimeout(timer)
    }
  }, [loading, allData])

  // ✅ RESIZE + REINIT FIX
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'))
      categoryRef.current?.slickGoTo(0)
      productRef.current?.slickGoTo(0)
    }, 500)

    return () => clearTimeout(timer)
  }, [location.pathname, showSlider])

  const selectedCategory = allData.find(
    (item) => item.primary_categories_name === activeTab,
  )

  const categorySliderSettings = {
    dots: false,
    infinite: allData.length > 1, // ✅ FIXED
    speed: 500,
    slidesToShow: Math.min(5, allData.length),
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 600, settings: { slidesToShow: 2 } },
    ],
  }

  const productSliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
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
            {showSlider && ( // ✅ IMPORTANT
              <Slider
                key={'cat-' + location.pathname}
                ref={categoryRef}
                {...categorySliderSettings}
                className="category-slider"
              >
                {allData.map((category) => (
                  <div key={category.id}>
                    <div
                      className={`tabs tab-title ${
                        activeTab === category.primary_categories_name
                          ? 'current'
                          : ''
                      }`}
                    >
                      <a
                        href="#!"
                        onClick={(e) => {
                          e.preventDefault()
                          setActiveTab(category.primary_categories_name)
                        }}
                        style={{
                          fontFamily: "'PT Sans', sans-serif",
                          display: 'block',
                        }}
                      >
                        {category.primary_categories_name}
                      </a>
                    </div>
                  </div>
                ))}
              </Slider>
            )}
          </div>
        </div>
      </section>

      {/* PRODUCT DISPLAY */}
      <section className="section-big-py-space">
        <div className="custom-container">
          <div className="row">
            <div className="col-12 p-2">
              {loading ? (
                <div className="text-center">Loading...</div>
              ) : selectedCategory ? (
                showSlider && ( // ✅ IMPORTANT
                  <Slider
                    key={'prod-' + location.pathname + showSlider}
                    ref={productRef}
                    {...productSliderSettings}
                  >
                    <div>
                      <div className="product-box3 mb-2">
                        <div className="media">
                          <div className="img-wrapper">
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
                          </div>

                          <div className="media-body ms-3">
                            <div className="product-detail">
                              <div
                                className="product-category"
                                style={{ fontFamily: "'PT Sans', sans-serif" }}
                              >
                                {selectedCategory.primary_categories_name}
                              </div>

                              <h3
                                style={{
                                  fontFamily: "'PT Sans', sans-serif",
                                }}
                              >
                                {selectedCategory.primary_categories_name}
                              </h3>

                              <p
                                style={{
                                  fontFamily: "'PT Sans', sans-serif",
                                }}
                              >
                                {selectedCategory.description}
                              </p>

                              <a
                                className="btn btn-rounded btn-sm"
                                href="#"
                                style={{
                                  fontFamily: "'PT Sans', sans-serif",
                                }}
                              >
                                Shop Now
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Slider>
                )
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

import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import axios from 'axios'
import defaultImg from './download.jfif'
import { Link } from 'react-router-dom'

const Tab_Products = () => {
  const [categories, setCategories] = useState([])
  const [activeCategoryId, setActiveCategoryId] = useState(null)
  const [activeCategoryImage, setActiveCategoryImage] = useState(defaultImg)
  const [activeCategory, setActiveCategory] = useState(null)

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
  const sliderRef = useRef(null)

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 1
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
          setActiveCategory(firstCat)
        }
      } catch (err) {
        console.error('Error fetching categories: ', err)
      }
    }
    fetchCategories()
  }, [])

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat)
  }

  return (
    <>
      {/* Tabs */}
      <section className="section-pb-space b-g-white">
        <div className="tab-product-main tab-four">
          <div className="tab-prodcut-contain">
            <ul className="tabs tab-title">
              <Slider key={sliderKey} ref={sliderRef} {...tabSliderSettings}>
                {categories.map((cat) => (
                  <li
                    key={cat.id}
                    className={activeCategoryId === cat.id ? 'current' : ''}
                    // style={{ marginTop: '15px' }}
                  >
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        handleCategoryClick(cat)
                      }}
                      style={{
                        display: 'inline-block',
                        padding: '8px 12px',
                        margin: '10px',
                        boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)',
                        fontSize: window.innerWidth < 576 ? '16px' : ' ',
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

      {/* Display selected category image */}
      <section className="our-gallery section-big-py-space b-g-white">
        <div className="custom-container">
          <div className="row">
            <div className="col-12">
              <Slider {...settings} className="gallery-slide no-arrow">
                <div>
                  <div style={{ width: '', display: 'inline-block' }}>
                    <div className="gallery-box">
                      <Link
                        to={`/category/${encodeURIComponent(activeCategory?.primary_categories_name || '')}`}
                        className="spotlight"
                      >
                        <img
                          src={activeCategory?.image || defaultImg}
                          alt="category"
                          className="img-fluid border"
                          style={{
                            height: '300px',
                            width: '250px',
                            objectFit: 'contain',
                            boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)',
                          }}
                          onError={(e) => {
                            e.target.src = defaultImg
                          }}
                        />
                        {/* <div className="gallery-contain">
                            <i className="fa fa-search-plus"></i>
                          </div> */}
                      </Link>
                    </div>
                  </div>
                </div>
              </Slider>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Tab_Products

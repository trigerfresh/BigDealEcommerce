import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './2.jpg'
import { Link } from 'react-router-dom'

const Tab_Product = () => {
  const [categories, setCategories] = useState([])
  const [activeCategoryId, setActiveCategoryId] = useState(null)

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
  const sliderRef = useRef(null)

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

  const categoryDisplaySettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    adaptiveHeight: true,
    swipeToSlide: true,

    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          centerMode: false,
        },
      },
    ],
  }

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:2600/api/categories')

        const apiData = response.data?.data || response.data || []

        const fixedData = apiData.map((cat) => {
          // replace only backslashes
          let cleanImage = cat.image?.replace(/\\/g, '/') || ''

          // fallback only if empty
          if (!cleanImage) {
            cleanImage = 'http://localhost:4000/assets/img/no-image.png'
          }

          return {
            ...cat,
            id: cat.id || cat._id,
            image: cleanImage,
          }
        })

        setCategories(fixedData)

        if (fixedData.length > 0) {
          setActiveCategoryId(fixedData[0].id?.toString())
        }
      } catch (err) {
        console.error('Error fetching categories:', err)
      }
    }

    fetchCategories()
  }, [])

  // ✅ selected category
  const selectedCategory = categories.find(
    (cat) => cat.id?.toString() === activeCategoryId?.toString(),
  )

  return (
    <>
      {/* CATEGORY TABS */}
      <section className="section-big-py-space b-g-white ">
        <div className="tab-product-main tab-four">
          <div className="tab-prodcut-contain">
            <div className="custom-container">
              {/* FIRST 4 (NORMAL UI) */}

              <ul
                className="tabs tab-title"
                style={{ boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)' }}
              >
                <Slider key={sliderKey} ref={sliderRef} {...tabSliderSettings}>
                  {categories.map((cat) => {
                    const catId = cat.id?.toString()

                    return (
                      <li
                        key={catId}
                        className={activeCategoryId === catId ? 'current' : ''}
                      >
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault()
                            setActiveCategoryId(catId)
                          }}
                          style={{ margin: '30px 30px' }}
                        >
                          {cat.primary_categories_name}
                        </a>
                      </li>
                    )
                  })}
                </Slider>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE DISPLAY */}
      <section className="our-gallery b-g-white section-big-pb-space pb-3">
        <div className="custom-container text-center">
          {selectedCategory ? (
            <Slider key={activeCategoryId} {...categoryDisplaySettings}>
              <div>
                <div
                  className="digipro-box"
                  style={{
                    boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)',
                    width: '200%',
                    maxWidth: window.innerWidth < 576 ? '220px' : '200px',
                    margin: '0 auto',
                    overflow: 'hidden',
                  }}
                >
                  <div className="img-wrraper">
                    <Link
                      to={`/category/${encodeURIComponent(selectedCategory?.primary_categories_name)}`}
                    >
                      <img
                        src={selectedCategory.image || defaultImg}
                        alt={selectedCategory.primary_categories_name}
                        className="img-fluid"
                        style={{
                          width: '100%',
                          maxHeight:
                            window.innerWidth < 576 ? '220px' : '300px',
                          objectFit: 'cover',
                        }}
                        onError={(e) => {
                          e.target.src = defaultImg
                        }}
                      />
                    </Link>
                  </div>

                  <div className="product-detail">
                    <Link
                      to={`/category/${encodeURIComponent(selectedCategory?.primary_categories_name)}`}
                    >
                      <h4>{selectedCategory.primary_categories_name}</h4>
                    </Link>
                    {/* <h5>by PixelStrap in Shopping</h5> */}
                  </div>
                </div>
              </div>
            </Slider>
          ) : (
            <p>Loading Image...</p>
          )}
        </div>
      </section>
    </>
  )
}

export default Tab_Product

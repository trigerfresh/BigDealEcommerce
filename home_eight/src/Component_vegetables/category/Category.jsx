import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { Link, useLocation } from 'react-router-dom'

const Category = () => {
  const [categories, setCategories] = useState([])
  const [slidesToShow, setSlidesToShow] = useState(5)
  const [sliderKey, setSliderKey] = useState(0)

  const location = useLocation()
  const sliderRef = useRef(null)

  // ✅ Responsive Slides
  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 3
    if (width < 768) return 5
    if (width < 992) return 5
    return 5
  }

  // ✅ Resize Handle
  useEffect(() => {
    const handleResize = () => {
      setSlidesToShow(getSlides())
    }

    handleResize()

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // ✅ Fix Back Navigation Issue
  useEffect(() => {
    const timeout = setTimeout(() => {
      setSlidesToShow(getSlides())

      // force re-render slider
      setSliderKey((prev) => prev + 1)

      // safe slider reset
      if (
        sliderRef.current &&
        typeof sliderRef.current.slickGoTo === 'function'
      ) {
        sliderRef.current.slickGoTo(0, true)
      }
    }, 300)

    return () => clearTimeout(timeout)
  }, [location.pathname])

  // ✅ Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/categories')
        const data = await res.json()

        if (data?.data) {
          setCategories(data.data)
        }
      } catch (err) {
        console.error('Error fetching categories', err)
      }
    }

    fetchCategories()
  }, [])

  const settings = {
    dots: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow,
    slidesToScroll: 1,
    autoplay: categories.length > slidesToShow,
    autoplaySpeed: 3000,
    arrows: false,
    swipeToSlide: true,
    touchMove: true,
    draggable: true,

    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  }

  return (
    <section className="rounded-category vagitable-category section-mt-space">
      <div className="container">
        <div className="row">
          <div className="col">
            <Slider
              key={sliderKey}
              ref={sliderRef}
              {...settings}
              className="slide-6 no-arrow"
            >
              {categories.map((cat, index) => (
                <div key={cat._id || index}>
                  <div className="category-contain">
                    <Link
                      to={`/category/${encodeURIComponent(
                        cat.primary_categories_name,
                      )}`}
                    >
                      <div className="img-wrapper">
                        <img
                          src={
                            cat.image ||
                            'http://localhost:4000/assets/img/cat_1.jpg'
                          }
                          alt={cat.primary_categories_name}
                          className="img-fluid"
                          style={{
                            width: '100px',
                          }}
                          onError={(e) => {
                            e.currentTarget.src =
                              'http://localhost:4000/assets/img/cat_1.jpg'
                          }}
                        />
                      </div>

                      <div>
                        <div
                          className="btn-rounded"
                          style={{
                            color: cat.title_color,
                            textAlign: 'center',
                            fontSize: window.innerWidth < 576 ? '12px' : '14px',
                          }}
                        >
                          {cat.primary_categories_name}
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Category

import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './download.jfif'
import { Link } from 'react-router-dom'

const CategoryProducts = () => {
  const [categories, setCategories] = useState([])

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
  const sliderRef = useRef(null)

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

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/categories')
        const data = await res.json()
        setCategories(data.data)
      } catch (err) {
        console.error('Error fetching categories : ', err)
      }
    }
    fetchCategories()
  }, [])

  const settings = {
    dots: false,
    arrows: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
  }

  return (
    <section className="category1">
      <div className="custom-container">
        <div className="row">
          <div className="col-12 pr-0">
            {/* Only this part changed → wrapped in Slider */}
            <Slider
              key={sliderKey}
              ref={sliderRef}
              {...settings}
              className="category-slide7 no-arrow mb--5"
            >
              {categories.map((cat) => (
                <div>
                  <Link
                    to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                  >
                    <div className="category-box">
                      <div className="img-wrapper">
                        <img
                          src={cat.image}
                          className="img-fluid"
                          alt="furniture"
                          style={{
                            height: '150px',
                            padding: '10px',
                            borderRadius: '15px',
                          }}
                          onError={(e) => {
                            e.currentTarget.src = defaultImg // fallback if image fails to load
                          }}
                        />
                      </div>
                      <div className="category-details">
                        <h4>{cat.primary_categories_name}</h4>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CategoryProducts

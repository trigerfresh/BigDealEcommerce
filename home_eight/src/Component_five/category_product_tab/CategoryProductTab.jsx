import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import axios from 'axios'
// import defaultImg from './download.jfif'
import { Link, useLocation } from 'react-router-dom'

const Category = () => {
  const [categories, setCategories] = useState([])
  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)

  const location = useLocation()
  const sliderRef = useRef(null)

  // ✅ width-based slides fix
  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 2
    if (width < 768) return 3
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

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:2600/api/categories')
        setCategories(response.data.data) // ✅ correct
      } catch (err) {
        console.error('Error while fetching categories : ', err)
      }
    }
    fetchCategories()
  }, [])

  const settings = {
    dots: false,
    arrows: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  return (
    <section className="rounded-category rounded-category-inverse ">
      <div className="container ">
        <div className="row">
          <div className="col">
            <div className="slide-6 no-arrow">
              <Slider key={sliderKey} ref={sliderRef} {...settings}>
                {categories.map((item, index) => (
                  <div key={index}>
                    <div style={{ width: '100%', display: 'inline-block' }}>
                      <div className="category-contain">
                        <div className="img-wrapper">
                          <Link
                            to={`/category/${encodeURIComponent(item?.primary_categories_name)}`}
                          >
                            {' '}
                            <img
                              src={item.image}
                              alt="category"
                              className="img-fluid"
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                              }}
                            />
                          </Link>
                        </div>

                        <Link
                          className="btn-rounded"
                          to={`/category/${encodeURIComponent(item?.primary_categories_name)}`}
                          style={{
                            color: '#000',
                            textDecoration: 'none',
                            fontSize: window.innerWidth < 576 ? '20px' : '',
                          }}
                        >
                          {item.primary_categories_name}
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Category

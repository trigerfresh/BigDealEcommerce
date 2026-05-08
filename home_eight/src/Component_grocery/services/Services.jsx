import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import axios from 'axios'
import defaultImg from './cat_1.jpg'
import { Link, useLocation } from 'react-router-dom'

const Services = () => {
  const [categories, setCategories] = useState([])

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)

  const location = useLocation()
  const sliderRef = useRef(null)

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 2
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

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:2600/api/categories')
        setCategories(response.data.data)
      } catch (err) {
        console.log('Error fetching categories: ', err)
      }
    }
    fetchCategories()
  }, [])

  const settings = {
    dots: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false, // Set to false to match the clean look in your screenshots
  }

  return (
    <section className="category2 section-mt-space pb-1">
      <div className="custom-container">
        <div className="row">
          <div className="col-12 pr-0">
            <Slider
              key={sliderKey}
              ref={sliderRef}
              {...settings}
              className="category-slide6 no-arrow "
            >
              {categories.map((cat) => (
                <div key={cat.id}>
                  <Link
                    to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                  >
                    <div
                      className="category-box border"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '10px',
                        height: '120px', // adjust height as needed
                        textAlign: 'center',
                        background: '#fff',
                        borderRadius: '8px',
                        boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',
                      }}
                    >
                      <div
                        className="icon-wrapper"
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          marginBottom: '5px',
                        }}
                      >
                        <img
                          src={cat.image}
                          alt={cat.name}
                          style={{
                            width: '40px',
                            height: '40px',
                            objectFit: 'cover',
                            borderRadius: '50%', // optional for round images
                            border: '1px solid #777',
                          }}
                          onError={(e) => {
                            e.currentTarget.src = defaultImg
                          }}
                        />
                      </div>
                      <div className="category-details">
                        <h6
                          style={{
                            fontSize: '12px',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            margin: 0,
                          }}
                        >
                          {cat.primary_categories_name}
                        </h6>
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

export default Services

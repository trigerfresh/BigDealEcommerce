import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './cat_1.jpg'
import { Link, useLocation } from 'react-router-dom'

// 1. Separate Component for Individual Hover Control
const CategoryItem = ({ cat }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    /* Mouse events ko bahar wale container par move kar diya gaya hai */
    <div
      className="services-box"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ cursor: 'pointer' }} // Taaki pure box par pointer dikhe
    >
      <Link
        to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          color: isHovered ? '#ffffff' : '#777777',
          fontWeight: 800,
          transition: 'all 0.3s ease',
          padding: '10px',
          borderRadius: '5px',
        }}
      >
        <img
          src={cat.image || defaultImg}
          alt={cat.primary_categories_name}
          style={{
            width: isMobile ? '50px' : '40px',
            height: '25px',
            objectFit: 'cover',
            flexShrink: 0,
            borderRadius: '4px',
          }}
          onError={(e) => {
            e.currentTarget.src = defaultImg
          }}
          className="border"
        />
        <span
          style={{
            fontSize: isMobile ? '16px' : '14px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {cat.primary_categories_name}
        </span>
      </Link>
    </div>
  )
}

const Services = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  const [slider_Key, setSlider_Key] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)

  const location = useLocation()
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
      setSlider_Key((prev) => prev + 1)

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
      } finally {
        setLoading(false)
      }
    }
    fetchCategories()
  }, [])

  if (loading) {
    return (
      <p style={{ textAlign: 'center', padding: '30px' }}>
        Loading products...
      </p>
    )
  }

  const settings = {
    dots: false,
    arrows: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  return (
    <section className="services2 section-pt-space p-3">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 pr-0">
            <div className="services-slide6">
              {categories.length > 0 ? (
                <Slider key={slider_Key} ref={sliderRef} {...settings}>
                  {categories.map((cat) => (
                    <div key={cat.id || cat.primary_categories_name}>
                      <CategoryItem cat={cat} />
                    </div>
                  ))}
                </Slider>
              ) : (
                <p style={{ textAlign: 'center' }}>No categories found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services

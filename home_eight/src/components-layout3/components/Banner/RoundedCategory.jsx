import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { Link, useLocation } from 'react-router-dom'
import Slider from 'react-slick'
import defaultCategoryImg from '/assets/images/defaultImg.png'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const RoundedCategory = () => {
  const [categories, setCategories] = useState([])

  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/categories')
        const data = res.data?.data || res.data || []

        if (Array.isArray(data)) {
          setCategories(shuffleArray(data))
        } else {
          setCategories([])
        }
      } catch (err) {
        console.error('Error fetching categories:', err)
        setCategories([])
      }
    }

    fetchCategories()
  }, [])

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

  const sliderSettings = {
    dots: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    arrows: false,
  }

  return (
    <section className="rounded-category section-mb-space">
      <div className="container">
        <Slider key={sliderKey} ref={sliderRef} {...sliderSettings}>
          {categories.map((cat) => {
            // const imagePath = cat.image ? cat.image : defaultCategoryImg

            return (
              <Link
                to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                key={cat._id}
                style={{
                  display: 'flex',
                  flexDirection: 'column', // image upar, name neeche
                  alignItems: 'center',
                  textDecoration: 'none',
                  padding: '10px',
                }}
              >
                <div
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    border: '1px solid white',
                    background: 'white',
                    overflow: 'hidden',
                    position: 'relative',
                    left: '25%',
                  }}
                >
                  <img
                    src={cat.image}
                    alt={cat.primary_categories_name || 'Category'}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                    }}
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.src = defaultCategoryImg
                    }}
                  />
                </div>
                <p
                  className="category-text"
                  style={{
                    marginTop: '8px',
                    color: 'white',
                    textAlign: 'center',
                    borderRadius: '12px',
                    padding: '5px',
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    textOverflow: 'ellipsis',
                    lineHeight: '18px',
                    // height: '36px',
                  }}
                >
                  {cat.primary_categories_name || 'No Name'}
                </p>
              </Link>
            )
          })}
        </Slider>
      </div>

      <style>{`
        .category-text {
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .category-text:hover {
          background-color: #f1bb3a;
          color: black;
          transform: scale(1.05);
        }
      `}</style>
    </section>
  )
}

export default RoundedCategory

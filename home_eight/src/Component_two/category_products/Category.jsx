import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import axios from 'axios'
import defaultImg from './download.jfif'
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
    <section className="rounded-category">
      <div className="container">
        <div className="row">
          <div className="col">
            <Slider key={sliderKey} ref={sliderRef} {...settings}>
              {Array.isArray(categories) &&
                categories.map((cat) => (
                  <div key={cat.id || cat._id}>
                    <div className="category-contain">
                      <div className="img-wrapper">
                        <div
                          style={{ display: 'flex', justifyContent: 'center' }}
                        >
                          <Link
                            to={`/category/${encodeURIComponent(cat?.primary_categories_name)}`}
                          >
                            <img
                              src={cat.image || defaultImg}
                              alt={cat.primary_categories_name}
                              className="img-fluid"
                              style={{
                                width: '100%',
                                maxWidth:
                                  window.innerWidth <= 768 ? '100px' : '120px',
                                aspectRatio: '1 / 1',
                                objectFit: 'cover',
                                borderRadius: '50%',
                                border: '3px solid #eee',
                                padding: '5px',
                                background: '#fff',
                                boxSizing: 'border-box',
                                display: 'block',
                              }}
                              onError={(e) => {
                                e.currentTarget.src = defaultImg
                              }}
                            />
                          </Link>
                        </div>
                      </div>
                      <Link
                        to={`/category/${encodeURIComponent(cat?.primary_categories_name)}`}
                        className="btn-rounded"
                        // style={{
                        //   fontSize: window.innerWidth < 576 ? '20px' : ' ',
                        // }}
                      >
                        {cat.primary_categories_name}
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

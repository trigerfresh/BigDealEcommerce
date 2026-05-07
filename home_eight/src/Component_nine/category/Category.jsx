import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './cat_1.jpg'
import { Link, useLocation } from 'react-router-dom'

const Category = () => {
  const [categories, setCategories] = useState([])

  const location = useLocation()

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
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
        const res = await fetch('http://localhost:2600/api/categories')
        const data = await res.json()
        setCategories(data.data)
      } catch (err) {
        console.error('Error fetching categories:', err)
      }
    }
    fetchCategories()
  }, [])

  const settings = {
    arrows: false,
    dots: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  }

  return (
    <section className="category2 section-pt-space">
      <div className="custom-container">
        <div className="row">
          <div className="col-12 pr-0">
            <div className="category-slide6 no-arrow">
              <Slider key={sliderKey} ref={sliderRef} {...settings}>
                {categories.map((cat) => (
                  <div key={cat.id} className="slick-slide">
                    <div
                      style={{
                        width: '100%',
                        display: 'inline-block',
                        padding: '0 5px',
                      }}
                    >
                      <Link
                        to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                        style={{ textDecoration: 'none' }}
                      >
                        <div
                          className="category-box"
                          style={{
                            /* Fix: Uniform height and alignment */
                            height: '160px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            textAlign: 'center',
                            // border: '1px solid #f9f9f9',
                            backgroundColor: '#fff',
                            boxShadow: 'rgba(149, 157, 165, 0.2) 0px 1px 1px',
                          }}
                        >
                          <div>
                            <div className="icon-wrapper">
                              <img
                                src={cat.image}
                                alt={cat.name}
                                style={{
                                  width: '128px',
                                  height: '100px',
                                  objectFit: 'cover',
                                  marginBottom: '15px',
                                }}
                                className="border"
                              />
                            </div>
                            <div className="category-details">
                              <h6
                                style={{
                                  margin: 0,
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  fontWeight: '600',
                                  fontSize: '14px',
                                  marginTop: '20px',
                                  lineHeight: '1',
                                  textTransform: 'uppercase',
                                  transition: 'all 0.5s ease',
                                  WebkitTransition: 'all 0.5s ease',
                                }}
                              >
                                {cat.primary_categories_name}
                              </h6>
                            </div>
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
      </div>
    </section>
  )
}

export default Category

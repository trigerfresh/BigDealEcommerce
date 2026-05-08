import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import { Link, useLocation } from 'react-router-dom'
// import defaultImg from './2.jpg'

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
        console.error('Error fetching categories', err)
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
    <section className="category2 section-py-space">
      <div className="title4 ">
        <h4 style={{ fontFamily: '"PT Sans", sans-serif' }}>
          our <span>services</span>
        </h4>
      </div>
      <div className="custom-container">
        <div className="row">
          <div className="col-12 pr-0">
            <div className="category-slide6 no-arrow">
              <Slider key={sliderKey} ref={sliderRef} {...settings}>
                {categories.map((cat) => (
                  <div className="px-2" key={cat.id}>
                    <a href="#">
                      <div
                        className="category-box"
                        style={{
                          height: '150px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          textAlign: 'center',
                          boxShadow: 'rgba(149, 157, 165, 0.1) 0px 2px 2px',
                          marginBottom: '2px',
                        }}
                      >
                        <div>
                          <Link
                            to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                          >
                            <div
                              className="icon-wrapper"
                              style={{
                                height: '70px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <img
                                src={cat.image}
                                alt={cat.primary_categories_name}
                                style={{
                                  width: '60px',
                                  height: '60px',
                                  objectFit: 'contain',
                                  borderRadius: '30px',
                                  border: '1px solid #444444',
                                  // padding: '5px',
                                }}
                              />
                            </div>

                            <div className="category-details">
                              <h6
                                style={{
                                  marginTop: '8px',
                                  fontSize: '17px',
                                  fontWeight: '700',
                                  fontFamily: '"PT Sans", sans-serif',
                                  textTransform: 'capitalize',
                                }}
                              >
                                {cat.primary_categories_name}
                              </h6>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </a>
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

export default Services

import React, { useState, useEffect, useRef } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { useLocation } from 'react-router-dom'

const Client = () => {
  const [testimonials, setTestimonials] = useState([])

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)

  const location = useLocation()
  const sliderRef = useRef(null)

  // ✅ width-based slides fix
  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 1
    if (width < 768) return 2
    if (width < 992) return 3
    return 3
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

  const settings = {
    dots: false,
    arrows: false,
    infinite: testimonials.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  // API Fetching Logic
  useEffect(() => {
    fetch('http://localhost:2600/api/testimonial')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setTestimonials(data.data)
        }
      })
      .catch((err) => console.error('Error fetching testimonials:', err))
  }, [])

  return (
    <>
      <div className="title7 section-big-pt-space">
        <h3>Feedback From clients</h3>
        <div className="line"></div>
      </div>
      <section className="testimonial6 section-big-pb-space b-g-white">
        <div className="custom-container">
          <div className="row testimonial-block">
            <div className="col-12">
              <div className="testimonial-slide3 no-arrow mb--5">
                {testimonials.length > 0 ? (
                  <Slider key={sliderKey} ref={sliderRef} {...settings}>
                    {testimonials.map((item) => (
                      <div key={item.id}>
                        <div className="testimonial-box">
                          <div className="img-wrapper">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="img-fluid"
                              onError={(e) => {
                                e.target.src =
                                  '../assets/images/testimonial/1.jpg' // Fallback image
                              }}
                            />
                          </div>
                          <div className="testimonial-detail">
                            <h3>{item.title}</h3>
                            <h6>Customer</h6>{' '}
                            {/* Default role ya API se role add kar sakte hain */}
                            <div className="quate">
                              <i className="fa fa-quote-left"></i>
                            </div>
                            <p
                              style={{
                                fontSize: '14px',
                                color: '#555',
                                lineHeight: '1.5',
                                margin: '5px 0',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: 3, // limits to 3 lines
                                WebkitBoxOrient: 'vertical',
                              }}
                            >
                              {item.description}
                            </p>
                            <ul>
                              <li>
                                <i className="fa fa-star"></i>
                              </li>
                              <li>
                                <i className="fa fa-star"></i>
                              </li>
                              <li>
                                <i className="fa fa-star"></i>
                              </li>
                              <li>
                                <i className="fa fa-star"></i>
                              </li>
                              <li>
                                <i className="fa fa-star"></i>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </Slider>
                ) : (
                  <p className="text-center">Loading testimonials...</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Client

import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import axios from 'axios'
import { useLocation } from 'react-router-dom'

const DEFAULT_IMAGE = '/assets/images/testimonial/1.jpg'

const HappyClients = () => {
  const [testimonials, setTestimonials] = useState([])

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(3)

  const location = useLocation()
  const sliderRef = useRef(null)

  // ✅ width-based slides fix
  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 1
    if (width < 768) return 2
    if (width < 1024) return 3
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

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/testimonial')
        const data = res.data?.data || []

        // Map backend fields to frontend fields
        const formatted = data.map((item) => ({
          id: item.id,
          name: item.title || 'Anonymous',
          role: item.designation || '',
          img: item.image || DEFAULT_IMAGE,
          comments: item.description || '',
        }))

        setTestimonials(formatted)
      } catch (err) {
        console.error('Error fetching testimonials:', err)
        setTestimonials([])
      }
    }

    fetchTestimonials()
  }, [])

  if (!testimonials.length) return null

  return (
    <>
      <div className="title8 section-big-my-space">
        <h4>our happy clients</h4>
      </div>

      <section className="testimonial3 section-big-pb-space">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 pr-0">
              <div className="testimonial-slide3 no-arrow">
                <Slider key={sliderKey} ref={sliderRef} {...settings}>
                  {testimonials.map((item) => (
                    <div key={item.id}>
                      <div
                        className="testimonial-box"
                        style={{
                          height: window.innerWidth < 992 ? '400px' : '300px',
                        }}
                      >
                        <div className="testimonial-detail">
                          <h3>{item.name}</h3>
                          <p
                            style={{
                              fontSize:
                                window.innerWidth < 992 ? '15px' : '14px',
                              color: '#555',
                              lineHeight: '1.5',
                              margin: '5px 0',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              display: '-webkit-box',
                              // WebkitLineClamp: 3, // limits to 3 lines
                              WebkitBoxOrient: 'vertical',
                            }}
                          >
                            {item.comments}
                          </p>
                          <h6>{item.role}</h6>
                        </div>
                        <div className="img-wrapper">
                          <img
                            src={item.img}
                            alt={item.name}
                            className="img-fluid"
                            onError={(e) => {
                              e.currentTarget.src = DEFAULT_IMAGE
                            }}
                          />
                        </div>
                        <ul>
                          {[...Array(5)].map((_, i) => (
                            <li key={i}>
                              <i className="fa fa-star"></i>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default HappyClients

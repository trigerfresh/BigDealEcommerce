import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { useLocation } from 'react-router-dom'

const DEFAULT_IMAGE = '../assets/images/testimonial/1.jpg'

const Testimonials = () => {
  const [testimonialData, setTestimonialData] = useState([])
  const [loading, setLoading] = useState(true)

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
    return 2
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

  // Slider settings
  const settings = {
    arrows: false, // Matches your "no-arrow" class intent
    dots: false,
    infinite: testimonialData.length > slidesToShow, // Infinite only if more than 3 items
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  }

  // Fetch testimonials from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:2600/api/testimonial')
        const data = await response.json()
        if (data.success && Array.isArray(data.data)) {
          // Map API data to frontend format
          const formatted = data.data.map((item) => ({
            id: item.id,
            name: item.title || 'Anonymous',
            img: item.image || DEFAULT_IMAGE,
            role: item.designation || '', // Optional if your API has it
            // Remove HTML tags from description
            text: item.description
              ? item.description.replace(/<\/?[^>]+(>|$)/g, '')
              : '',
          }))
          setTestimonialData(formatted)
        }
        setLoading(false)
      } catch (err) {
        console.error('Error fetching testimonials:', err)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading || !testimonialData.length) return null

  return (
    <>
      <div className="title8 section-big-my-space">
        <h4>our happy clients</h4>
      </div>
      <section className="testimonial2 section-big-pb-space">
        <div className="custom-container">
          <div className="row">
            <div className="col-12 pr-0">
              <div className="testimonial-slide3 no-arrow">
                <Slider key={sliderKey} ref={sliderRef} {...settings}>
                  {testimonialData.map((item) => (
                    <div key={item.id} className="testimonial-item">
                      <div className="testimonial-box">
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
                        <div className="testimonial-detail">
                          <h3>{item.name}</h3>
                          <p
                            style={{
                              fontSize: '14px',
                              color: '#555',
                              display: '-webkit-box',
                              WebkitLineClamp: 3, // ✅ max 3 lines
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              minHeight: '60px', // ✅ equal height
                            }}
                          >
                            {item.text}
                          </p>
                          <h6>{item.role}</h6>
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
    </>
  )
}

export default Testimonials

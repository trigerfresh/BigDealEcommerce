import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const DEFAULT_IMAGE = '/assets/images/testimonial/1.jpg'

const TestimonialSection = () => {
  const [testimonials, setTestimonials] = useState([])

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5)
  }

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        // ✅ API CHANGED HERE
        const res = await axios.get('http://localhost:2600/api/testimonial')

        const data = res.data?.data

        if (Array.isArray(data)) {
          setTestimonials(shuffleArray(data))
        } else {
          setTestimonials([])
        }
      } catch (error) {
        console.error('Error fetching testimonials:', error)
        setTestimonials([])
      }
    }

    fetchTestimonials()
  }, [])

  const getImageUrl = (image) => {
    if (!image || typeof image !== 'string') return DEFAULT_IMAGE

    const cleanPath = image.replace(/\\/g, '/')
    return cleanPath.startsWith('http') ? cleanPath : `/${cleanPath}`
  }

  const settings = {
    dots: false,
    infinite: testimonials.length > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
  }

  if (!testimonials.length) {
    return null
  }

  return (
    <section className="testimonial">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <Slider {...settings}>
              {testimonials.map((testimonial) => (
                <div key={testimonial.id}>
                  <div className="testimonial-contain">
                    <div className="media d-flex align-items-center">
                      {/* IMAGE */}
                      <div
                        className="testimonial-img me-3"
                        style={{
                          width: '80px',
                          height: '80px',
                          overflow: 'hidden',
                          flexShrink: 0,
                        }}
                      >
                        <img
                          src={getImageUrl(testimonial.image)}
                          alt={testimonial.title || 'testimonial'}
                          onError={(e) => {
                            e.currentTarget.src = DEFAULT_IMAGE
                          }}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: '50%',
                            border: 'none',
                          }}
                        />
                      </div>

                      {/* TEXT */}
                      <div className="media-body">
                        {/* ✅ API FIELD FIX */}
                        <h5>{testimonial.title || 'Anonymous'}</h5>

                        <p>
                          {testimonial.description ? (
                            <span
                              dangerouslySetInnerHTML={{
                                __html: testimonial.description,
                              }}
                            />
                          ) : (
                            <>
                              {testimonial.designation || ''}
                              {testimonial.location
                                ? `, ${testimonial.location}`
                                : ''}
                            </>
                          )}
                        </p>
                      </div>
                    </div>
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

export default TestimonialSection

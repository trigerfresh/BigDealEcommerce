import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Testimonials = () => {
  const [testimonialData, setTestimonialData] = useState([])
  const [loading, setLoading] = useState(true)
  const sliderRef = useRef(null)

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:2600/api/testimonial')
        const data = await response.json()
        if (data.success && Array.isArray(data.data)) {
          // Convert HTML description to plain text
          const formatted = data.data.map((item) => ({
            id: item.id,
            name: item.title || 'Anonymous',
            img: item.image || DEFAULT_IMAGE,
            text: item.description
              ? item.description.replace(/<\/?[^>]+(>|$)/g, '')
              : '',
          }))
          setTestimonialData(formatted)
        }
        setLoading(false)
      } catch (error) {
        console.error('Error fetching testimonials:', error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <section className="testimonial testimonial-inverse section-mb-space">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            {/* Buttons */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '10px',
              }}
            ></div>

            {/* ✅ Only Slider (NO extra slick divs) */}
            <Slider ref={sliderRef} {...settings}>
              {/* Slide 1 */}
              {testimonialData.map((item) => (
                <div key={item.id}>
                  <div className="testimonial-contain">
                    <div className="media">
                      <div className="testimonial-img">
                        <img
                          src={item.img}
                          className="img-fluid rounded-circle"
                          alt="testimonial"
                        />
                      </div>
                      <div className="media-body">
                        <h5>{item.name}</h5>
                        <p>{item.text}</p>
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

export default Testimonials

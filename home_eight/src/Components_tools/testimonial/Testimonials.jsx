import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const DEFAULT_IMAGE = '../assets/images/testimonial/1.jpg'

const Testimonials = () => {
  const [testimonialData, setTestimonialData] = useState([])
  const [loading, setLoading] = useState(true)

  const settings = {
    dots: false,
    infinite: testimonialData.length > 1, // infinite only if more than 1 testimonial
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    className: 'slide-1 no-arrow',
  }

  // Fetch testimonials from API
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

  if (loading || !testimonialData.length) return null

  return (
    <section
      className="testimonial banner-style1 bg-size"
      style={{
        backgroundImage: 'url("../assets/images/tools/testimonial/1.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        display: 'block',
      }}
    >
      <img
        src="../assets/images/tools/testimonial/1.jpg"
        alt="tools"
        className="img-fluid bg-img"
        style={{ display: 'none' }}
      />
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <Slider {...settings}>
              {testimonialData.map((item) => (
                <div key={item.id}>
                  <div style={{ width: '100%', display: 'inline-block' }}>
                    <div className="testimonial-contain">
                      <div className="media">
                        <div className="testimonial-img">
                          <img
                            src={item.img}
                            className="img-fluid rounded-circle"
                            alt={item.name}
                            onError={(e) => {
                              e.currentTarget.src = DEFAULT_IMAGE
                            }}
                          />
                        </div>
                        <div className="media-body">
                          <h5>{item.name}</h5>
                          <p>{item.text}</p>
                        </div>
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

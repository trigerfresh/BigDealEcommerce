import React, { useState, useEffect } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Testimonials = () => {
  // 1. State define karein data store karne ke liye
  const [testimonialData, setTestimonialData] = useState([])
  const [loading, setLoading] = useState(true)

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  }

  // 2. API fetch function
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:2600/api/testimonial')
        const data = await response.json()
        setTestimonialData(data.data) // API response ko state mein set karein
        setLoading(false)
      } catch (error) {
        console.error('Error fetching testimonials:', error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Loading state (Optional)
  if (loading) return null

  return (
    <section
      className="testimonial block section-mb-space bg-size"
      style={{
        backgroundImage: "url('/assets/images/furniture1/testimonial/1.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        display: 'block',
      }}
    >
      <img
        src="../assets/images/furniture1/testimonial/1.jpg"
        alt="testimonial"
        className="img-fluid bg-img"
        style={{ display: 'none' }}
      />
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            {/* 3. Check karein ki data hai ya nahi phir map karein */}
            {testimonialData.length > 0 ? (
              <Slider {...settings} className="slide-1 no-arrow">
                {testimonialData.map((item) => (
                  <div key={item.id || item._id}>
                    {' '}
                    {/* MongoDB use kar rahe hain toh _id ho sakta hai */}
                    <div className="testimonial-contain">
                      <div className="media">
                        <div className="testimonial-img">
                          <img
                            // Agar API se image path aa raha hai toh item.img use karein
                            src={item.image}
                            className="img-fluid rounded-circle"
                            alt="testimonial"
                            onError={(e) => {
                              e.target.src = '/assets/images/testimonial/1.jpg'
                            }} // Fallback image
                          />
                        </div>
                        <div className="media-body">
                          <h5
                            style={{
                              fontSize: '14px',
                              lineHeight: '1.4',
                              marginBottom: '0',
                              letterSpacing: '0.05em',
                            }}
                          >
                            {item.name}
                          </h5>
                          <p
                            style={{
                              fontSize: '14px',
                              lineHeight: '1.4',
                              marginBottom: '0',
                              letterSpacing: '0.05em',
                            }}
                          >
                            {item.text || item.description}
                          </p>{' '}
                          {/* API field name ke hisaab se check karein */}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            ) : (
              <p className="text-center">No testimonials found.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

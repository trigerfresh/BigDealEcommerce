import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Button from 'react-bootstrap/Button'
import { Link } from 'react-router-dom'

const AboutUs = () => {
  const [aboutData, setAboutData] = useState(null)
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
            img: item.image,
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

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/about')

        // API array return kar raha hai
        if (res.data.data && res.data.data.length > 0) {
          setAboutData(res.data.data[0])
        }
      } catch (err) {
        console.error('Error fetching about page:', err)
      }
    }

    fetchAbout()
  }, [])

  if (!aboutData) {
    return <p>Loading...</p>
  }

  return (
    <>
      <section className="about-page section-big-py-space">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-6">
              <div className="banner-section">
                <img
                  src={aboutData.url}
                  className="img-fluid w-100"
                  alt={aboutData.title}
                />
              </div>
            </div>

            <div className="col-lg-6">
              <h4>{aboutData.title}</h4>

              <p className="mb-2">{aboutData.description}</p>
              <div>
                <Link to="/contact" className="btn btn-primary">
                  Contact Us
                </Link>{' '}
              </div>
            </div>
          </div>
        </div>
      </section>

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
    </>
  )
}

export default AboutUs

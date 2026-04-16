import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import axios from 'axios'

// Make sure slick-carousel CSS is imported somewhere in App.js or index.js
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

const DEFAULT_IMAGE = '/assets/images/testimonial/1.jpg'

const HappyClients = () => {
  const [testimonials, setTestimonials] = useState([])

  const settings = {
    arrows: false,
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 },
      },
    ],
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
                <Slider {...settings}>
                  {testimonials.map((item) => (
                    <div key={item.id}>
                      <div
                        className="testimonial-box"
                        style={{ height: '300px' }}
                      >
                        <div className="testimonial-detail">
                          <h3>{item.name}</h3>
                          <p
                            style={{
                              fontSize: '14px',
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

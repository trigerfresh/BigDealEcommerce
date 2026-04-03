import React, { useState, useEffect } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Client = () => {
  const [testimonials, setTestimonials] = useState([])

  const settings = {
    dots: false,
    infinite: testimonials.length > 3, // Data hone par hi infinite chale
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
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
                  <Slider {...settings}>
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
                            <p>{item.description}</p>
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

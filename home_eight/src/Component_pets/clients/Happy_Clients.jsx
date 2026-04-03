import React, { useState, useEffect } from 'react'

const Happy_Clients = () => {
  const [testimonials, setTestimonials] = useState([])

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch('http://localhost:2600/api/testimonial')
        const data = await response.json()
        setTestimonials(data.data)
      } catch (error) {
        console.error('Error fetching testimonials:', error)
      }
    }

    fetchTestimonials()
  }, [])

  return (
    <>
      <div className="title4">
        <h4>
          our happy <span>clients</span>
        </h4>
      </div>

      <section
        className="testimonial4 section-big-py-space bg-size"
        style={{
          backgroundImage: 'url("../assets/images/pets/testimonial/1.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          display: 'block',
        }}
      >
        <img
          src="../assets/images/pets/testimonial/1.jpg"
          alt="testimonial"
          className="img-fluid bg-img"
          style={{ display: 'none' }}
        />
        <div className="custom-container">
          <div className="row">
            <div className="col-12 pr-0">
              <div className="testimonial-slide3 no-arrow slick-initialized slick-slider">
                <button
                  className="slick-prev slick-arrow"
                  aria-label="Previous"
                  type="button"
                  style={{ display: 'inline-block' }}
                >
                  Previous
                </button>
                <div className="slick-list draggable">
                  <div
                    className="slick-track"
                    style={{
                      opacity: 1,
                      width: 'auto', // Adjusted for dynamic content
                      display: 'flex',
                      transform: 'translate3d(0px, 0px, 0px)',
                    }}
                  >
                    {testimonials.map((item, index) => (
                      <div
                        key={item._id || index}
                        className="slick-slide"
                        style={{ width: '412px' }}
                      >
                        <div>
                          <div
                            style={{ width: '100%', display: 'inline-block' }}
                          >
                            <div className="testimonial-box">
                              <div className="img-wrapper">
                                <img
                                  src={
                                    item.image ||
                                    '../assets/images/testimonial/1.jpg'
                                  }
                                  alt="testimonial"
                                  className="img-fluid"
                                />
                              </div>
                              <div className="testimonial-detail">
                                <p>{item.description || item.message}</p>
                                <h3>{item.name}</h3>
                                <h6>{item.designation || item.role}</h6>
                                <ul>
                                  {[...Array(5)].map((_, i) => (
                                    <li key={i}>
                                      <i className="fa fa-star"></i>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  className="slick-next slick-arrow"
                  aria-label="Next"
                  type="button"
                  style={{ display: 'inline-block' }}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Happy_Clients

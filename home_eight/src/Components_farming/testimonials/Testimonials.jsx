import React, { useEffect, useState } from 'react'

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([])
  // Step 1: Active index track karne ke liye state
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    fetch('http://localhost:2600/api/testimonial')
      .then((response) => response.json())
      .then((data) => {
        setTestimonials(data.data || [])
      })
      .catch((error) => console.error('Error fetching testimonials:', error))
  }, [])

  // Next/Prev buttons ke liye functions
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    )
  }

  return (
    <section
      className="testimonial5 section-big-my-space bg-size"
      style={{
        backgroundImage: 'url("../assets/images/farming/testimonial/1.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        display: 'block',
      }}
    >
      <img
        src="../assets/images/farming/testimonial/1.jpg"
        alt="testimonial"
        className="img-fluid bg-img"
        style={{ display: 'none' }}
      />
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="testimonial-top-slide no-arrow slick-initialized slick-slider">
              <div className="slick-list draggable">
                <div
                  className="slick-track"
                  style={{ opacity: '1', width: '100%', display: 'flex' }}
                >
                  {/* Step 2: Sirf active testimonial dikhane ke liye filter ya conditional class */}
                  {testimonials.map((item, index) => (
                    <div
                      key={index}
                      className={`slick-slide ${index === activeIndex ? 'slick-current slick-active' : ''}`}
                      style={{
                        width: '100%',
                        position: 'relative',
                        display: index === activeIndex ? 'block' : 'none', // Baaki hidden rahenge
                        opacity: 1,
                      }}
                    >
                      <div>
                        <div style={{ width: '100%', display: 'inline-block' }}>
                          <div className="testimonial-detail">
                            <h3>{item.title}</h3>
                            <h4>{item.designation || 'farmer'}</h4>
                            <p> {item.description || item.message} </p>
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
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Images Wrapper */}
            <div className="img-wrraper-mian">
              <div className="testimonial-bottom-slide no-arrow slick-initialized slick-slider">
                <button
                  className="slick-prev slick-arrow"
                  type="button"
                  onClick={handlePrev}
                  style={{ display: 'inline-block' }}
                >
                  Previous
                </button>
                <div className="slick-list draggable">
                  <div
                    className="slick-track"
                    style={{ opacity: 1, display: 'flex', gap: '10px' }}
                  >
                    {testimonials.map((item, index) => (
                      <div
                        key={index}
                        className={`slick-slide ${index === activeIndex ? 'slick-active' : ''}`}
                        style={{
                          width: '117px',
                          cursor: 'pointer',
                          border:
                            index === activeIndex
                              ? '2px solid #5cb85c'
                              : 'none', // Clicked image highlight
                        }}
                        // Step 3: Image click par index set karna
                        onClick={() => setActiveIndex(index)}
                      >
                        <div>
                          <div
                            style={{ width: '100%', display: 'inline-block' }}
                          >
                            <div className="img-wrraper">
                              <img
                                src={
                                  item.image ||
                                  `../assets/images/testimonial/${index + 1}.jpg`
                                }
                                alt="testimonial"
                                className="img-fluid"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  className="slick-next slick-arrow"
                  type="button"
                  onClick={handleNext}
                  style={{ display: 'inline-block' }}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

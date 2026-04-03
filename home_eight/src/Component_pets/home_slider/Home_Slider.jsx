import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Home_Slider = () => {
  const [slides, setSlides] = useState([])
  // 1. Hover index track karne ke liye state
  const [hoveredIndex, setHoveredIndex] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length > 0) {
          setSlides(data.data.slice(0, 2))
        }
      })
      .catch((err) => console.error('Error fetching banners:', err))
  }, [])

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

  // --- Inline Styles ---
  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    opacity: isHovered ? 1 : 0,
    visibility: isHovered ? 'visible' : 'hidden',
    transition: 'all 0.5s ease-in-out',
    zIndex: 1,
  })

  const contentStyle = (isHovered) => ({
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: isHovered ? 'translate(-50%, -50%)' : 'translate(-50%, -40%)',
    width: '100%',
    textAlign: 'center',
    opacity: isHovered ? 1 : 0,
    transition: 'all 0.5s ease-in-out',
    zIndex: 2,
  })

  return (
    <section className="pets-slide home-slide">
      <Slider {...settings} className="slide-1 no-arrow">
        {slides.map((slide, index) => {
          const isHovered = hoveredIndex === index

          return (
            <div key={index}>
              <div
                style={{
                  width: '100%',
                  display: 'inline-block',
                  position: 'relative',
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className="slide-main bg-size"
                  style={{
                    backgroundImage: `url(${slide?.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '450px', // Proper height for slider
                    position: 'relative',
                    display: 'block',
                    overflow: 'hidden',
                  }}
                >
                  {/* Overlay Div */}
                  <div style={overlayStyle(isHovered)}></div>

                  {/* <div className="animat-block">
                    <img
                      src={slide?.image || 'No image'}
                      className="img-fluid animat1"
                      alt={slide.title}
                    />
                  </div> */}

                  {/* Centered Content */}
                  <div style={contentStyle(isHovered)}>
                    <div className="custom-container">
                      <h3 style={{ color: slide.title_color }}>
                        {slide.title.split(' ').slice(0, 4).join(' ')}
                      </h3>
                      <h2
                        style={{
                          color: slide.title_color,
                          fontSize: '40px',
                          fontWeight: 'bold',
                          marginBottom: '10px',
                        }}
                      >
                        {slide.title.split(' ').slice(4, 10).join(' ')}
                      </h2>

                      <div
                        style={{
                          maxWidth: '420px',
                          margin: '20px auto',
                        }}
                      >
                        <input
                          type="text"
                          className="form-control"
                          placeholder="search your pets"
                          style={{
                            textAlign: 'center',
                            padding: '20px',
                            borderRadius: '30px',
                          }}
                        />
                      </div>

                      <a
                        href={slide.url}
                        className="btn btn-rounded"
                        style={{
                          // backgroundColor: '#ff6a00',
                          color: '#fff',
                          border: 'none',
                        }}
                      >
                        search
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </Slider>
    </section>
  )
}

export default Home_Slider

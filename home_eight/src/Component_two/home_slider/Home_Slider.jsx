import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Home_Slider = () => {
  const [slides, setSlides] = useState([])
  const [offerBanner, setOfferBanner] = useState(null)
  // Track the specific index being hovered
  const [hoveredIndex, setHoveredIndex] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setSlides(data.data)
        }
      })
      .catch((err) => console.log('Error fetching banners: ', err))
  }, [])

  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setOfferBanner(data.data[0])
        }
      })
  }, []) // Added empty dependency array to prevent infinite loops

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  }

  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    opacity: isHovered ? 1 : 0,
    // FIX: Changed 'visibility' to 'visible'
    visibility: isHovered ? 'visible' : 'hidden',
    transition: 'all 0.4s ease-in-out',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    cursor: 'pointer',
    // FIX: Changed 'none' to 'auto' so you can click the button
    pointerEvents: isHovered ? 'auto' : 'none',
  })

  return (
    <section
      className="theme-slider section-pt-space home-slide"
      style={{ marginTop: '-10px' }}
    >
      <div className="custom-container">
        <div className="row">
          <div className="col-xl-8 col-lg-9 offset-xl-2 px-abjust">
            <Slider {...settings} className="slide-1 no-arrow border">
              {slides.map((item, index) => {
                const color = item.title_color
                return (
                  <div key={index} style={{ position: 'relative' }}>
                    <div
                      className="slider-banner"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                      // Pass the unique index here
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <div className="slider-img">
                        <ul className={`layout2-slide-${index + 1}`}>
                          <li>
                            <img
                              src={item.image}
                              className="img-fluid"
                              alt={item.title}
                            />
                          </li>
                        </ul>
                      </div>

                      {/* Move the overlay INSIDE the hover container */}
                      <div
                        className="slider-banner-contain"
                        style={overlayStyle(hoveredIndex === index)}
                      >
                        <div className="text-center">
                          <h4 style={{ color }}>{item.title}</h4>
                          <h1 style={{ color }}>
                            {item.title.split(' ').slice(0, 3).join(' ')}
                          </h1>
                          <a href={item.url} className="btn btn-normal">
                            Shop Now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </Slider>
          </div>

          <div
            className="col-xl-2 col-sm-3 ps-0 offer-banner"
            style={{
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid gray',
            }}
            // Pass the unique index here
            onMouseEnter={() => setHoveredBanner(1)} // Jab mouse aaye
            onMouseLeave={() => setHoveredBanner(null)}
          >
            <div className="offer-banner-img">
              {offerBanner?.image && (
                <img
                  src={offerBanner.image}
                  alt={offerBanner.title}
                  className="img-fluid"
                />
              )}
            </div>
            <div
              className="banner-contain"
              style={overlayStyle(hoveredBanner === 1)}
            >
              <a href="#">
                <h5 style={{ color: offerBanner?.title_color }}>
                  {offerBanner?.title}
                </h5>
                <div className="discount-offer">
                  <h1>50%</h1>
                  <sup>off</sup>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home_Slider

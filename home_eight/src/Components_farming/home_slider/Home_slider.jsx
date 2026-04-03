import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Home_slider = () => {
  const [slides, setSlides] = useState([])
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

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  }

  // 1. Overlay logic
  const overlayStyle = (index) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    opacity: hoveredIndex === index ? 1 : 0,
    visibility: hoveredIndex === index ? 'visible' : 'hidden',
    transition: 'all 0.5s ease',
    zIndex: 1,
  })

  // 2. Middle Content logic
  const contentWrapperStyle = (index) => ({
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)', // Perfectly middle
    textAlign: 'center',
    width: '100%',
    zIndex: 2,
    opacity: hoveredIndex === index ? 1 : 0, // Show only on hover
    transition: 'all 0.5s ease',
  })

  return (
    <section
      className="farming-slide home-slide bg-size"
      style={{ position: 'relative' }}
    >
      <div className="slide-1 no-arrow">
        <Slider {...settings}>
          {slides.map((item, index) => {
            const color =
              item.title_color && item.title_color.trim() !== ''
                ? item.title_color
                : '#fff'

            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className="slide-main"
                  style={{
                    backgroundImage: `url(${item.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '450px', // Slide ki fixed height ensure karein
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Overlay */}
                  <div style={overlayStyle(index)}></div>

                  {/* Middle Text and Button Container */}
                  <div style={contentWrapperStyle(index)}>
                    <h3 style={{ color, marginBottom: '10px' }}>
                      {item.title?.split(' ').slice(0, 2).join(' ')}
                    </h3>
                    <h2 style={{ color, fontSize: '45px', fontWeight: 'bold' }}>
                      {item.title?.split(' ').slice(2, 4).join(' ')}
                    </h2>
                    <h4 style={{ color, margin: '15px 0' }}>
                      {item.title?.split(' ').slice(4, 9).join(' ')}
                    </h4>
                    <a
                      href={item.url}
                      className="btn btn-rounded btn-md btn-solid" // 'btn-solid' class adds better visibility
                      style={{
                        borderRadius: '50px',
                      }}
                    >
                      Shop Now
                    </a>
                  </div>

                  {/* Animation Blocks (Keep them visible or hide based on need) */}
                  <div
                    className="animat-block"
                    style={{ zIndex: 0, opacity: 0.5 }}
                  >
                    <img
                      src="../assets/images/farming/slider/animat/1.png"
                      className="img-fluid animat2"
                      alt="anim"
                    />
                    <img
                      src="../assets/images/farming/slider/animat/2.png"
                      className="img-fluid animat3"
                      alt="anim"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </Slider>
      </div>
    </section>
  )
}

export default Home_slider

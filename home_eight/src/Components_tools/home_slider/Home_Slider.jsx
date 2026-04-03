import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Home_Slider = () => {
  const [banners, setBanners] = useState([])
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4000,
  }

  const sliderImages = [
    '/assets/images/tools/slider/1.png',
    '/assets/images/tools/slider/2.png',
    '/assets/images/tools/slider/3.png',
  ]

  useEffect(() => {
    fetch('http://localhost:2600/api/banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setBanners(data.data.slice(0, 3))
        }
      })
      .catch((err) => console.error('Error fetching banners:', err))
  }, [])

  // --- Styles for Toggle Effect ---
  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.3)', // Hover hone par dark layer
    opacity: isHovered ? 1 : 0,
    visibility: isHovered ? 'visible' : 'hidden',
    transition: 'all 0.4s ease-in-out',
    zIndex: 1,
  })

  const overlayContentStyle = (isHovered) => ({
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: isHovered
      ? 'translate(-50%, -50%) scale(1)'
      : 'translate(-50%, -40%) scale(0.9)',
    zIndex: 2,
    textAlign: 'center',
    width: '90%',
    opacity: isHovered ? 1 : 0,
    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
    pointerEvents: isHovered ? 'auto' : 'none',
  })

  return (
    <section className="tools-slide home-slide">
      <Slider {...settings}>
        {banners.map((banner, index) => {
          const isHovered = hoveredIndex === index

          return (
            <div key={index}>
              <section
                style={{
                  backgroundImage: `url(${banner.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  minHeight: '350px', // Proper height
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* 1. Dark Overlay */}
                <div style={overlayStyle(isHovered)}></div>

                {/* 2. Original Image Container (Hover par thoda blur) */}
                <div
                  style={{
                    width: '100%',
                    textAlign: 'center',
                    filter: isHovered ? 'blur(2px)' : 'none',
                    transition: '0.4s ease',
                  }}
                >
                  <img
                    src={sliderImages[index]}
                    alt="product"
                    style={{
                      maxHeight: '350px',
                      margin: '0 auto',
                      objectFit: 'cover',
                    }}
                  />
                </div>

                {/* 3. Title aur Button (Sirf Hover par dikhega) */}
                <div style={overlayContentStyle(isHovered)}>
                  <h2
                    style={{
                      color: banner.title_color, // White color for visibility on dark overlay
                      fontSize: '20px',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      marginBottom: '10px',
                    }}
                  >
                    {banner.title}
                  </h2>

                  <button
                    style={{
                      background: '#ff4c3b',
                      border: 'none',
                      padding: '15px 45px',
                      color: '#fff',
                      borderRadius: '30px',
                      fontWeight: '700',
                      fontSize: '18px',
                      cursor: 'pointer',
                      // boxShadow: '0 4px 15px rgba(255, 76, 59, 0.4)',
                    }}
                  >
                    SHOP NOW
                  </button>
                </div>
              </section>
            </div>
          )
        })}
      </Slider>
    </section>
  )
}

export default Home_Slider

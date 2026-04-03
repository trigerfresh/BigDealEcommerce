import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const FurnitureSlider = () => {
  const [slide1, setSlide1] = useState(null)
  const [slide2, setSlide2] = useState(null)
  const [hoveredSlide, setHoveredSlide] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length >= 0) {
          setSlide1(data.data[0])
          setSlide2(data.data[1])
        }
      })
      .catch((err) => console.error('Error fetching banners:', err))
  }, [])

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  }

  const getOverlayStyle = (id) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Thoda aur dark kiya taaki center text chamke
    zIndex: 1,
    transition: 'opacity 0.4s ease',
    opacity: hoveredSlide === id ? 1 : 0,
    pointerEvents: 'none',
  })

  const getContentStyle = (id) => ({
    transition: 'all 0.5s ease',
    opacity: hoveredSlide === id ? 1 : 0,
    visibility: hoveredSlide === id ? 'visible' : 'hidden',
    transform: hoveredSlide === id ? 'scale(1)' : 'scale(0.9)', // Scale effect center ke liye achha lagta hai
    textAlign: 'center', // Text center align karne ke liye
    width: '100%',
  })

  // Center Container Style
  const centerFlexStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%', // Poori height cover karega taaki middle mein aaye
    width: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 2,
  }

  return (
    <section className="furniture-slide">
      <Slider {...settings} className="slide-1">
        {/* ================= Slide 1 ================= */}
        <div
          onMouseEnter={() => setHoveredSlide(1)}
          onMouseLeave={() => setHoveredSlide(null)}
        >
          <div
            className="slide-main bg-size"
            style={{
              backgroundImage: `url(${slide1?.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center center',
              position: 'relative',
              height: '400px',
            }}
          >
            <div style={getOverlayStyle(1)}></div>

            {/* Middle Alignment Container */}
            <div style={centerFlexStyle}>
              <div className="container">
                <div style={getContentStyle(1)}>
                  <h2
                    style={{
                      color: slide1?.title_color || '#fff',
                      fontSize: '40px',
                      fontWeight: 'bold',
                    }}
                  >
                    {slide1?.title.split(' ').slice(0, 2).join(' ')}
                  </h2>
                  <h3
                    style={{
                      color: slide1?.title_color || '#fff',
                      fontSize: '24px',
                    }}
                  >
                    {slide1?.title.split(' ').slice(2, 4).join(' & ')}
                  </h3>
                  <p
                    style={{
                      color: slide1?.title_color || '#fff',
                      maxWidth: '600px',
                      margin: '10px auto',
                    }}
                  >
                    {slide1?.title.split(' ').slice(4, 9).join(' ')}
                  </p>
                  <div style={{ marginTop: '20px' }}>
                    <a
                      href={slide1?.url}
                      className="btn btn-rounded btn-md"
                      style={{ padding: '10px 30px' }}
                    >
                      Shop Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= Slide 2 ================= */}
        <div
          onMouseEnter={() => setHoveredSlide(2)}
          onMouseLeave={() => setHoveredSlide(null)}
        >
          <div
            className="slide-main bg-size"
            style={{
              backgroundImage: `url(${slide2?.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center center',
              position: 'relative',
              height: '400px',
            }}
          >
            <div style={getOverlayStyle(2)}></div>

            {/* Middle Alignment Container */}
            <div style={centerFlexStyle}>
              <div className="container">
                <div style={getContentStyle(2)}>
                  <h2
                    style={{
                      color: slide2?.title_color || '#fff',
                      fontSize: '40px',
                      fontWeight: 'bold',
                    }}
                  >
                    {slide2?.title.split(' ').slice(0, 2).join(' ')}
                  </h2>
                  <h3
                    style={{
                      color: slide2?.title_color || '#fff',
                      fontSize: '24px',
                    }}
                  >
                    {slide2?.title.split(' ').slice(2, 4).join(' & ')}
                  </h3>
                  <p
                    style={{
                      color: slide2?.title_color || '#fff',
                      maxWidth: '600px',
                      margin: '10px auto',
                    }}
                  >
                    {slide2?.title.split(' ').slice(4, 9).join(' ')}
                  </p>
                  <div style={{ marginTop: '20px' }}>
                    <a
                      href={slide2?.url}
                      className="btn btn-rounded btn-md"
                      style={{ padding: '10px 30px' }}
                    >
                      Shop Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slider>
    </section>
  )
}

export default FurnitureSlider

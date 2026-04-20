import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const FurnitureSlider = () => {
  const [slide1, setSlide1] = useState(null)
  const [slide2, setSlide2] = useState(null)
  const [hoveredSlide, setHoveredSlide] = useState(null)
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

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
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    zIndex: 1,
    transition: 'opacity 0.4s ease',

    // Desktop: no overlay
    // Mobile: always overlay
    opacity: isDesktop ? 0 : 1,
  })

  const getContentStyle = (id) => ({
    transition: 'all 0.5s ease',

    // 🔥 Desktop: always visible
    // 🔥 Mobile: only on hover
    opacity: isDesktop ? 1 : hoveredSlide === id ? 1 : 0,

    visibility: isDesktop
      ? 'visible'
      : hoveredSlide === id
        ? 'visible'
        : 'hidden',

    transform: isDesktop
      ? 'scale(1)'
      : hoveredSlide === id
        ? 'scale(1)'
        : 'scale(0.9)',

    width: '100%',
  })

  const getContainerStyle = () => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: isDesktop ? 'flex-end' : 'center',
    height: '100%',
    width: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 2,
    paddingLeft: isDesktop ? '700px' : '0px', // ❌ paddingLeft hatao
  })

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

              backgroundSize: isDesktop ? 'cover' : 'contain',
              backgroundRepeat: 'no-repeat',
              position: 'relative',
              height: isDesktop ? '400px' : '200px',
              overflow: 'hidden',
            }}
          >
            <div style={getOverlayStyle(1)}></div>

            {/* Middle Alignment Container */}
            <div style={getContainerStyle()}>
              <div
                className="container"
                style={{
                  width: '100%',
                  maxWidth: isDesktop ? '1140px' : '100%',
                  margin: '0 auto',
                }}
              >
                <div
                  style={{
                    width: isDesktop ? 'auto' : '100%',
                    textAlign: isDesktop ? 'left' : 'center',
                  }}
                >
                  <div style={getContentStyle(1)}>
                    <h2
                      style={{
                        color: slide1?.title_color || '#fff',
                        fontSize: '40px',
                        fontWeight: '700',
                        fontFamily: '"Rubik", sans-serif',
                        textTransform: 'capitalize',
                        lineHeight: '1',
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
              // backgroundSize: 'cover',
              backgroundSize: isDesktop ? 'cover' : 'contain',
              // backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              position: 'relative',
              height: isDesktop ? '400px' : '200px',
              overflow: 'hidden',
            }}
          >
            <div style={getOverlayStyle(2)}></div>

            {/* Middle Alignment Container */}
            <div style={getContainerStyle()}>
              <div
                className="container"
                style={{
                  width: '100%',
                  maxWidth: isDesktop ? '1140px' : '100%',
                  margin: '0 auto',
                }}
              >
                <div
                  style={{
                    width: isDesktop ? 'auto' : '100%',
                    textAlign: isDesktop ? 'left' : 'center',
                  }}
                >
                  <div style={getContentStyle(2)}>
                    <h2
                      style={{
                        color: slide2?.title_color || '#fff',
                        fontSize: '40px',
                        fontWeight: '700',
                        fontFamily: '"Rubik", sans-serif',
                        textTransform: 'capitalize',
                        lineHeight: '1',
                      }}
                    >
                      {slide2?.title.split(' ').slice(0, 2).join(' ')}
                    </h2>
                    <h3
                      style={{
                        color: slide2?.title_color || '#fff',
                        fontSize: '24px',
                        fontWeight: '400',
                        textTransform: 'capitalize',
                        marginBottom: '5px',
                      }}
                    >
                      {slide2?.title.split(' ').slice(2, 8).join(' & ')}
                    </h3>
                    {/* <p
                    style={{
                      color: slide2?.title_color || '#fff',
                      maxWidth: '600px',
                      margin: '10px auto',
                      fontSize: '24px',
                      fontWeight: '400',
                      textTransform: 'capitalize',
                      marginBottom: '5px',
                    }}
                  >
                    {slide2?.title.split(' ').slice(4, 9).join(' ')}
                  </p> */}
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
        </div>
      </Slider>
    </section>
  )
}

export default FurnitureSlider

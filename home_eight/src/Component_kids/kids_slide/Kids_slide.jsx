import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Kids_slide = () => {
  const [slide1, setSlide1] = useState(null)
  const [slide2, setSlide2] = useState(null)
  const [hoveredSlide, setHoveredSlide] = useState(null)
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 768)

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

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
    flexDirection: 'column', // ✅ IMPORTANT
    alignItems: isDesktop ? 'flex-start' : 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
    position: 'relative',

    top: 0,
    left: '520px',
    zIndex: 2,
    paddingLeft: isDesktop ? '100px' : '0px',
    textAlign: isDesktop ? 'right' : 'center',
  })

  return (
    <section className="furniture-slide">
      <Slider {...settings} className="slide-1">
        {/* ================= Slide 1 ================= */}
        <div
          onMouseEnter={() => setHoveredSlide(1)}
          onMouseLeave={() => setHoveredSlide(null)}
        >
          {isLargeScreen ? (
            // ✅ DESKTOP / TABLET (>=768px) → NO CHANGE
            <div
              className="slide-main bg-size"
              style={{
                backgroundImage: `url(${slide1?.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                height: '400px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={getOverlayStyle(1)}></div>

              <div style={getContainerStyle()}>
                <h2
                  style={{
                    color: slide1?.title_color || '#fff',
                    fontSize: '40px',
                    fontWeight: '700',
                    fontFamily: '"Balsamiq Sans", cursive',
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
                <div>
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
          ) : (
            // ✅ MOBILE (<768px)
            <div
              style={{
                width: '100%',
                height: '200px',
                position: 'relative',
                textAlign: 'center',
              }}
            >
              {/* 🔥 IMAGE (NO CROP) */}
              <img
                src={slide1?.image}
                alt=""
                style={{
                  width: '100%',
                  height: '100%',
                  // display: 'block',
                  // objectFit: 'contain',
                }}
              />

              {/* 🔥 OVERLAY */}
              <div style={getOverlayStyle(1)}></div>

              {/* 🔥 TEXT (hover only on mobile) */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                }}
              >
                <div style={getContentStyle(1)}>
                  <h2
                    style={{
                      color: slide1?.title_color,
                      fontSize: '24px',
                      fontFamily: '"Balsamiq Sans", cursive',
                    }}
                  >
                    {slide1?.title.split(' ').slice(0, 5).join(' ')}
                  </h2>
                  <div>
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
          )}
        </div>

        {/* ================= Slide 2 ================= */}
        <div
          onMouseEnter={() => setHoveredSlide(1)}
          onMouseLeave={() => setHoveredSlide(null)}
        >
          {isLargeScreen ? (
            // ✅ DESKTOP / TABLET (>=768px) → NO CHANGE
            <div
              className="slide-main bg-size"
              style={{
                backgroundImage: `url(${slide2?.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                height: '400px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={getOverlayStyle(1)}></div>

              <div style={getContainerStyle()}>
                <h2
                  style={{
                    color: slide1?.title_color || '#fff',
                    fontSize: '40px',
                    fontWeight: '700',
                    fontFamily: '"Balsamiq Sans", cursive',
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
                  }}
                >
                  {slide2?.title.split(' ').slice(2, 4).join(' & ')}
                </h3>
                <p
                  style={{
                    color: slide2?.title_color || '#fff',
                    maxWidth: '600px',
                    margin: '5px auto',
                  }}
                >
                  {/* {slide2?.title.split(' ').slice(4, 8).join(' ')} */}
                </p>
                <div>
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
          ) : (
            // ✅ MOBILE (<768px)
            <div
              style={{
                width: '100%',
                height: '200px',
                position: 'relative',
                textAlign: 'center',
              }}
            >
              {/* 🔥 IMAGE (NO CROP) */}
              <img
                src={slide2?.image}
                alt=""
                style={{
                  width: '100%',
                  height: '100%',
                }}
              />

              {/* 🔥 OVERLAY */}
              <div style={getOverlayStyle(1)}></div>

              {/* 🔥 TEXT (hover only on mobile) */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                }}
              >
                <div style={getContentStyle(1)}>
                  <h2
                    style={{
                      color: slide2?.title_color,
                      fontSize: '24px',
                      fontFamily: '"Balsamiq Sans", cursive',
                    }}
                  >
                    {slide2?.title}
                  </h2>
                  <div>
                    <a
                      href={slide2?.url}
                      className="btn btn-rounded btn-md"
                      // style={{ padding: '10px 30px' }}
                    >
                      Shop Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Slider>
    </section>
  )
}

export default Kids_slide

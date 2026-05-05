import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Home_slider = () => {
  const [slide1, setSlide1] = useState(null)
  const [slide2, setSlide2] = useState(null)
  const [hoveredBanner, setHoveredBanner] = useState(null)

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    fetch('http://localhost:2600/api/banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length >= 2) {
          setSlide1(data.data[0])
          setSlide2(data.data[1])
        }
      })
      .catch((err) => console.error('Error fetching banners: ', err))
  }, [])

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
  }

  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: isMobile ? 'flex' : 'none', // 👈 IMPORTANT
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    opacity: isMobile ? 1 : isHovered ? 1 : 0,
    visibility: isMobile ? 'visible' : isHovered ? 'visible' : 'hidden',
    transition: 'all 0.4s ease-in-out',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 2,
  })

  const slideMainStyle = (imageUrl) => ({
    backgroundImage: `url("${imageUrl}")`,
    backgroundSize: 'cover',
    backgroundPosition: '15% center',
    backgroundRepeat: 'no-repeat', // Image repeat nahi hogi
    display: 'block',
    position: 'relative',
    height: isMobile ? '250px' : '450px',

    overflow: 'hidden', // Extra image bahar nahi dikhegi
  })

  const centerContentStyle = (isHovered) => ({
    position: 'absolute',
    top: '50%',
    left: isMobile ? '50%' : '550px', // 👈 mobile center, desktop left
    transform: isMobile ? 'translate(-50%, -50%)' : 'translateY(-50%)',
    textAlign: isMobile ? 'center' : 'left',
    zIndex: 3,
    width: isMobile ? '100%' : 'auto',

    // 👇 visibility logic
    opacity: isMobile ? 1 : 1,
    visibility: 'visible',

    transition: 'all 0.4s ease-in-out',
  })

  return (
    <section className="section-pb-space grocery-slide bg-white home-slide m-3">
      <div className="custom-container" style={{ marginTop: '-10px' }}>
        <div className="row grocery-slide-block">
          <div className="col-md-12">
            <Slider {...settings} className="slide-1 no-arrow">
              {/* Slide 1 */}
              {slide1 && (
                <div
                  onMouseEnter={() => !isMobile && setHoveredBanner('slide1')}
                  onMouseLeave={() => !isMobile && setHoveredBanner(null)}
                >
                  <div
                    className="slide-main bg-size border"
                    style={slideMainStyle(slide1.image)}
                  >
                    <div style={overlayStyle(hoveredBanner === 'slide1')}></div>

                    <div
                      className="slide-contain"
                      style={centerContentStyle(hoveredBanner === 'slide1')}
                    >
                      <div>
                        <h3 style={{ color: slide1.title_color }}>
                          {slide1.title.split(' ').slice(0, 2).join(' ')}
                        </h3>
                        <h2 style={{ color: slide1.title_color }}>
                          {slide1.title.split(' ').slice(2, 4).join(' & ')}
                        </h2>
                        <h4 style={{ color: slide1.title_color }}>
                          {slide1.title.split(' ').slice(4).join(' ')}
                        </h4>
                        <a href={slide1.url} className="btn btn-md btn-rounded">
                          Shop Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 2 */}
              {slide2 && (
                <div
                  onMouseEnter={() => !isMobile && setHoveredBanner('slide2')}
                  onMouseLeave={() => !isMobile && setHoveredBanner(null)}
                >
                  <div
                    className="slide-main bg-size"
                    style={slideMainStyle(slide2.image)}
                  >
                    <div style={overlayStyle(hoveredBanner === 'slide2')}></div>

                    <div
                      className="slide-contain"
                      style={centerContentStyle(hoveredBanner === 'slide2')}
                    >
                      <div>
                        <h3 style={{ color: slide2.title_color }}>
                          {slide2.title.split(' ').slice(0, 2).join(' ')}
                        </h3>
                        <h2 style={{ color: slide2.title_color }}>
                          {slide2.title.split(' ').slice(2, 4).join(' & ')}
                        </h2>
                        <h4 style={{ color: slide2.title_color }}>
                          {slide2.title.split(' ').slice(4).join(' ')}
                        </h4>
                        <a href={slide2.url} className="btn btn-md btn-rounded">
                          Shop Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home_slider

import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Home_Slider = () => {
  const [slides, setSlides] = useState([])
  const [hovered, setHovered] = useState(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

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

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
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

  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: isMobile ? 0 : '30px',
    width: '100%',
    height: '100%',

    background: isMobile ? 'rgba(0,0,0,0.5)' : 'transparent',

    display: 'flex',
    alignItems: isMobile ? 'center' : 'flex-end',
    justifyContent: isMobile ? 'center' : 'flex-end',
    flexDirection: 'column',

    opacity: isMobile ? (isHovered ? 1 : 0) : 1,
    visibility: isMobile ? (isHovered ? 'visible' : 'hidden') : 'visible',
    transition: '0.3s ease',
    paddingBottom: isMobile ? '0' : '180px',
    paddingRight: isMobile ? '0' : '250px',
  })

  return (
    <section
      className="theme-slider section-py-space home-slide"
      style={{ paddingTop: isMobile ? '0px' : '0px' }}
    >
      <div
        className={isMobile ? 'custom-container' : ''}
        style={{
          width: '100%',
          maxWidth: isMobile ? 'auto' : '100%',
          padding: isMobile ? '0px' : '0',
        }}
      >
        <div className="col-12 slider-slide">
          <div className="slide-1 no-arrow">
            <Slider {...settings}>
              {slides.map((item, index) => {
                const color = item.title_color || '#000'

                return (
                  <div key={index}>
                    <div
                      className="slider-banner slide-banner-3 border"
                      style={{ position: 'relative' }}
                      onMouseEnter={() => setHovered(index)}
                      onMouseLeave={() => setHovered(null)}
                    >
                      <div
                        className="slider-img"
                        style={{
                          backgroundImage: `url(${item.image})`,
                          backgroundSize: 'cover', // full cover
                          backgroundPosition: '0% center', // center
                          backgroundRepeat: 'no-repeat',
                          width: '100%',
                          height: isMobile ? '200px' : '400px',
                        }}
                      >
                        <ul className={`layout4-slide-${index + 1}`}>
                          {/* <li>
                              <img
                                src={item.image}
                                className="img-fluid"
                                alt={item.title}
                              /> 
                            </li>*/}
                        </ul>
                      </div>

                      <div
                        className="slider-banner-contain"
                        style={overlayStyle(hovered === index)}
                      >
                        <div
                          style={{
                            textAlign: isMobile ? 'center' : 'left',
                          }}
                        >
                          <h5
                            style={{
                              color,
                              fontFamily: "'PT Sans', sans-serif",
                              fontSize: isMobile ? '20px' : ' ',
                            }}
                          >
                            {item.title.split(' ').slice(0, 2).join(' ')}
                          </h5>

                          <h3
                            style={{
                              color,
                              fontFamily: "'PT Sans', sans-serif",
                              fontSize: isMobile ? '20px' : ' ',
                            }}
                          >
                            {item.title.split(' ').slice(2, 5).join(' ')}
                          </h3>

                          {/* <h1 style={{ color }}>
                              {item.title.split(' ').slice(2, 5).join(' ')}
                            </h1>

                            <h2 style={{ color }}>
                              {item.title.split(' ').slice(2, 5).join(' ')}
                            </h2> */}

                          <a
                            href={item.url}
                            // className="btn btn-normal"
                            // target="_blank"
                            // rel="noopener noreferrer"
                            // className="btn btn-rounded btn-md btn-solid"
                            style={{
                              fontSize: isMobile ? '11px' : '14px', // 🔥 small text on mobile
                              padding: isMobile ? '10px 20px' : '18px 50px', // 🔥 small padding
                              fontWeight: '700',
                              color: '#ffffff',
                              backgroundColor: '#1e9a05',
                              borderRadius: '25px',
                              position: 'relative',
                              WebkitTransition: 'all 0.3s',
                              transition: 'all 0.3s',
                              lineHeight: '1',
                              display: 'inline-block',
                              letterSpacing: '0.05em',
                            }}
                          >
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
        </div>
      </div>
    </section>
  )
}

export default Home_Slider

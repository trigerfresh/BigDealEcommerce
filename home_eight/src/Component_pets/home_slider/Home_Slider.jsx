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
    left: isMobile ? '0' : '-5%',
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
    paddingRight: isMobile ? '0' : '50px',
  })

  return (
    <section
      className="theme-slider section-py-space home-slide p-0"
      // style={{ paddingTop: isMobile ? '40px' : '' }}
    >
      <div className="custom-container p-0">
        <div className="row m-0">
          <div className="col-12 p-0">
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
                            height: isMobile ? '200px' : '380px',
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
                              textAlign: isMobile ? 'center' : 'center',
                              position: isMobile ? '' : 'relative',
                              left: isMobile ? '' : '-20%',
                              top: isMobile ? '' : '100px',
                            }}
                          >
                            <h3
                              style={{
                                color: item.title_color,
                                fontSize: isMobile ? '20px' : '24px',
                                fontWeight: isMobile ? '100' : '100',
                                letterSpacing: '1px',
                                fontFamily: '"Roboto", sans-serif',
                              }}
                            >
                              {item.title.split(' ').slice(0, 2).join(' ')}
                            </h3>
                            <h1
                              style={{
                                color: item.title_color,
                                fontSize: isMobile ? '20px' : '24px',
                                fontWeight: isMobile ? '600' : '600',
                                letterSpacing: '1px',
                                fontFamily: '"Aclonica", sans-serif',
                              }}
                            >
                              {item.title.split(' ').slice(2, 4).join(' & ')}
                            </h1>
                            {/* <h2 style={{ color: item.title_color }}>
                              {item.title.split(' ').slice(4).join(' ')}
                            </h2> */}

                            {/* <div
                              style={{
                                maxWidth: '420px',
                                margin: '20px auto',
                              }}
                            >
                              <input
                                type="text"
                                className="form-control"
                                placeholder="search your products"
                                style={{
                                  textAlign: 'center',
                                  padding: '20px',
                                  borderRadius: '30px',
                                  width: '400px',
                                }}
                              />
                            </div> */}
                            <a
                              href={item.url}
                              className="btn btn-rounded"
                              style={{
                                fontSize: '14px',
                              }}
                            >
                              SHOP NOW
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
      </div>
    </section>
  )
}

export default Home_Slider

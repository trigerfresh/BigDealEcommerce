import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const FurnitureSlider = () => {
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
    left: isMobile ? 0 : '7%',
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
                              left: isMobile ? '' : '-5%',
                              top: isMobile ? '' : '60px',
                            }}
                          >
                            <h2
                              style={{
                                color: item?.title_color || '#fff',
                                fontSize: isMobile ? '25px' : '40px',
                                fontWeight: '700',
                                fontFamily: '"Rubik", sans-serif',
                                textTransform: 'capitalize',
                                lineHeight: '1',
                              }}
                            >
                              {item?.title.split(' ').slice(0, 2).join(' ')}
                            </h2>
                            <h3
                              style={{
                                color: item?.title_color || '#fff',
                                fontSize: '24px',
                                fontWeight: '400',
                                textTransform: 'capitalize',
                                marginBottom: '5px',
                              }}
                            >
                              {item?.title.split(' ').slice(2, 8).join(' & ')}
                            </h3>
                            {/* <h2 style={{ color: item.title_color }}>
                              {item.title.split(' ').slice(4).join(' ')}
                            </h2> */}
                            <div style={{ marginTop: '20px' }}>
                              <a
                                href={item?.url}
                                className="btn btn-rounded btn-md"
                                style={{
                                  // padding: '10px 30px',
                                  fontSize: '14px',
                                }}
                              >
                                Shop Now
                              </a>
                            </div>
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

export default FurnitureSlider

import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Home_Slider = () => {
  const [slides, setSlides] = useState([])
  const [offerBanner, setOfferBanner] = useState([])
  // const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 1024)

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 1024)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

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
    ;(fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setOfferBanner(data.data[0])
        }
      })
      .catch((err) => console.log('Error fetching banners: ', err)),
      [])
  })

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
  }

  return (
    <section className="theme-slider section-pt-space ms-3">
      <div className="container-fluid p-0">
        <div className="row g-0 m-0">
          {/* LEFT SLIDER */}
          <div className="col-xl-8 col-lg-9 offset-xl-2 p-0">
            <Slider {...settings}>
              {slides.map((item, index) => (
                <div key={index}>
                  {/* 🔥 ADD THIS INNER WRAPPER */}
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      height: isSmallScreen ? '250px' : '450px',
                    }}
                  >
                    {/* IMAGE */}
                    <img
                      src={item.image}
                      alt="banner"
                      style={{
                        width: '100%',
                        height: '100%',
                        // objectFit: 'cover',
                        display: 'block',
                      }}
                    />

                    {/* TEXT */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '50%',
                        right: isSmallScreen ? '80px' : '100px', // ✅ responsive
                        transform: 'translateY(-50%)',
                        textAlign: 'left', // 👉 important for right alignment
                        zIndex: 999,
                        color: 'black',
                        maxWidth: isSmallScreen ? '70%' : '40%',
                        fontFamily: "'PT Sans', sans-serif",
                      }}
                    >
                      <h4
                        style={{
                          fontSize: isSmallScreen ? '14px' : '24px',
                          textTransform: 'capitalize',
                          lineHeight: '1',
                          paddingBottom: '8px',
                        }}
                      >
                        {item.title?.split(' ').slice(0, 2).join(' ')}
                      </h4>
                      <h1
                        style={{
                          lineHeight: '1',
                          paddingBottom: '12px',
                          fontWeight: '700',
                          fontSize: isSmallScreen ? '14px' : '72px',
                        }}
                      >
                        {item.title?.split(' ').slice(2, 9).join(' ')}
                      </h1>
                      {/* <h1>{item.title?.split(' ').slice(4, 9).join(' ')}</h1> */}

                      <a href={item.url} className="btn btn-normal">
                        shop now
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          {/* RIGHT OFFER BANNER */}
          <div className="col-xl-2 col-sm-3 p-0 offer-banner">
            <img
              src={offerBanner.image}
              alt=""
              style={{
                width: '100%',
                height: isSmallScreen ? '250px' : '450px',
                objectFit: 'cover',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home_Slider

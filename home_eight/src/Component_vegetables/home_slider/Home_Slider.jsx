import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Home_Slider = () => {
  const [slides, setSlides] = useState([])
  const [offerBanner, setOfferBanner] = useState([])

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
    arrows: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  }

  return (
    <section className="theme-slider section-pt-space">
      <div className="custom-container">
        <div className="row">
          <div className="col-xl-8 col-lg-9 offset-xl-2 px-abjust">
            {/* ✅ Just replace this div with Slider */}
            <Slider {...settings} className="slide-1 no-arrow">
              {/* Slide 1 */}
              {slides.map((item, index) => {
                return (
                  <div>
                    <div className="slider-banner slide-banner-5">
                      <div className="slider-img">
                        <ul className={`layout6-slide-${index + 1}`}>
                          <li>
                            <img
                              src={item.image}
                              className="img-fluid"
                              alt="slider"
                            />
                          </li>
                        </ul>
                      </div>
                      <div className="slider-banner-contain">
                        <div>
                          <h5 style={{ color: item.title_color }}>
                            {' '}
                            {item.title.split(' ').slice(0, 2).join(' ')}
                          </h5>
                          <h3 style={{ color: item.title_color }}>
                            {' '}
                            {item.title.split(' ').slice(2, 4).join(' ')}
                          </h3>
                          <h1 style={{ color: item.title_color }}>
                            {' '}
                            {item.title.split(' ').slice(4, 9).join(' ')}
                          </h1>
                          <a href="#" className="btn btn-rounded">
                            shop now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </Slider>
          </div>

          {/* Right banner (unchanged) */}

          <div className="col-xl-2 col-sm-3 ps-0 offer-banner">
            <div className="offer-banner-img">
              <img
                src={offerBanner.image}
                alt={offerBanner.title}
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home_Slider

import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Home_Slider = () => {
  const [slides, setSlides] = useState([])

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

  return (
    <section
      className="theme-slider section-py-space home-slide"
      style={{ marginTop: '-28px' }}
    >
      <div className="custom-container">
        <div className="row slider-layout-4">
          <div className="col-xl-10 slider-slide">
            <div className="slide-1 no-arrow">
              <Slider {...settings}>
                {slides.map((item, index) => {
                  const color = item.title_color || '#000'

                  return (
                    <div key={index}>
                      <div className="slider-banner slide-banner-3 border">
                        <div className="slider-img">
                          <ul className={`layout4-slide-${index + 1}`}>
                            <li>
                              <img
                                src={item.image}
                                className="img-fluid"
                                alt={item.title}
                              />
                            </li>
                          </ul>
                        </div>

                        <div className="slider-banner-contain">
                          <div>
                            <h5 style={{ color }}>
                              {item.title.split(' ').slice(0, 2).join(' ')}
                            </h5>

                            <h3 style={{ color }}>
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
                              className="btn btn-normal"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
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
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home_Slider

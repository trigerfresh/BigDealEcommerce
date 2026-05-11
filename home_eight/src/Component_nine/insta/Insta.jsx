import React from 'react'
import Slider from 'react-slick'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Insta = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 5,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  }

  const instaImages = [
    ['1.jpg', '2.jpg'],
    ['3.jpg', '4.jpg'],
    ['5.jpg', '6.jpg'],
    ['7.jpg', '8.jpg'],
    ['9.jpg', '10.jpg'],
    ['11.jpg', '12.jpg'],
    ['13.jpg', '14.jpg'],
    ['2.jpg', '6.jpg'],
  ]

  return (
    <section className="instagram section-big-py-space b-g-white">
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="insta-contant insta-contant-inverse">
              <div className="slide-7 no-arrow">
                <Slider {...settings}>
                  {instaImages.map((group, index) => (
                    <div key={index}>
                      <div
                        style={{
                          width: '100%',
                          display: 'inline-block',
                        }}
                      >
                        {group.map((img, i) => (
                          <div className="instagram-box" key={i}>
                            <img
                              src={`../assets/images/cosmetic/instagram/${img}`}
                              className="img-fluid"
                              alt="insta"
                            />
                            <div className="insta-cover">
                              <i className="fa fa-instagram"></i>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </Slider>
              </div>

              <div className="insta-sub-contant">
                <div className="insta-title">
                  <h4>
                    <span>#</span>INSTAGRAM
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Insta

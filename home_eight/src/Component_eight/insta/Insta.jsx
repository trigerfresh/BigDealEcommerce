import React from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Insta = () => {
  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 7,
    slidesToScroll: 1,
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

  const images = [
    '../assets/images/furniture1/instagram/1.jpg',
    '../assets/images/furniture1/instagram/2.jpg',
    '../assets/images/furniture1/instagram/3.jpg',
    '../assets/images/furniture1/instagram/4.jpg',
    '../assets/images/furniture1/instagram/5.jpg',
    '../assets/images/furniture1/instagram/6.jpg',
    '../assets/images/furniture1/instagram/7.jpg',
  ]

  return (
    <section className="instagram">
      <div className="container-fluid">
        <div className="row">
          <div className="col p-0 position-relative">
            <div className="insta-contant1">
              <Slider {...settings} className="slide-7 no-arrow">
                {images.map((img, index) => (
                  <div key={index}>
                    <div style={{ width: '100%', display: 'inline-block' }}>
                      <div className="instagram-box">
                        <img src={img} className="img-fluid" alt="insta" />
                        <div className="insta-cover">
                          <i className="fa fa-instagram"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>

              <div className="insta-sub-contant1">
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

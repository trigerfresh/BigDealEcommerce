import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Slider from 'react-slick'
import defaultBannerImg from '/assets/images/layout-3/slider/1.2.png'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const HomeSlider = () => {
  const [sliders, setSliders] = useState([])

  // Helper to shuffle array
  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5)

  useEffect(() => {
    // Fetch banners from API
    axios
      .get(`${BASE_URL}/api/banners`)
      .then((res) => {
        const data = res.data?.data || []
        if (Array.isArray(data) && data.length > 0) {
          const shuffled = shuffleArray(data)
          setSliders(shuffled)
        } else {
          setSliders([])
        }
      })
      .catch((err) => {
        console.error('Error fetching sliders:', err)
        setSliders([])
      })
  }, [])

  // Slick slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    autoplay: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  }

  return (
    <section className="home-slide">
      <div className="home-slider-wrapper">
        <Slider {...settings}>
          {(sliders.length === 0 ? [{}] : sliders).map((slider, index) => {
            const imagePath = slider?.image || defaultBannerImg
            const link = slider?.url || '#'

            return (
              <div key={slider?.id || index}>
                <div className="slider-banner">
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    <div className="slider-img">
                      <img
                        src={imagePath}
                        alt={slider?.title || 'banner'}
                        className="img-fluid"
                        style={{
                          width: '100%',
                          height: '500px',
                          objectFit: 'cover',
                        }}
                        onError={(e) => {
                          e.currentTarget.src = defaultBannerImg
                        }}
                      />
                    </div>
                  </a>
                </div>
              </div>
            )
          })}
        </Slider>
      </div>
    </section>
  )
}

export default HomeSlider

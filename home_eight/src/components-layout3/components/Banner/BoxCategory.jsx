import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Slider from 'react-slick'

const BoxCategory = () => {
  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)

  const location = useLocation()
  const sliderRef = useRef(null)

  // ✅ width-based slides fix
  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 2
    if (width < 768) return 2
    if (width < 992) return 3
    return 8
  }

  useEffect(() => {
    const handleResize = () => {
      setSlidesToShow(getSlides())
    }

    handleResize() // initial
    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setSlidesToShow(getSlides()) // 🔥 FORCE CORRECT VALUE
      setSliderKey((prev) => prev + 1)

      if (sliderRef.current) {
        sliderRef.current.slickGoTo(0, true)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [location.pathname])

  const items = [
    '10% off',
    'under @99',
    'free shipping',
    'extra 10% off',
    '$79 cashback',
    '80% off',
    'on sale',
    'only $49',
    'under @150',
    'save money',
  ]

  const settings = {
    dots: false,
    arrows: false,
    infinite: items.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 2000,
  }

  return (
    <section className="box-category section-pb-space">
      <div className="container-fluid">
        <Slider {...settings}>
          {items.map((text, index) => (
            <div key={index} style={{ padding: '0 10px' }}>
              <div className="box-category-contain">
                <h4>{text}</h4>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  )
}

export default BoxCategory

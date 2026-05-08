import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import defaultImg from './cat_1.jpg'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { Link } from 'react-router-dom'

const Category = () => {
  const [categories, setCategories] = useState([])

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
  const sliderRef = useRef(null)

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 2
    if (width < 768) return 2
    if (width < 992) return 3
    return 4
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

  const settings = {
    dots: false,
    arrows: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  useEffect(() => {
    fetch('http://localhost:2600/api/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data.data))
      .catch((err) => console.error('Error fetching categories:', err))
  }, [])

  // Categories ko divide karne ka cleaner way
  const categoriesRow1 = categories.slice(0, 5)
  const categoriesRow2 = categories.slice(0, 5)

  const renderSlides = (data) =>
    data.map((item) => (
      <div key={item._id} className="p-2">
        {' '}
        {/* Padding for spacing between cards */}
        <div
          className="category-box "
          style={{
            background: '#fff',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.2)',
          }}
        >
          <div
            className="img-wrapper"
            style={{ position: 'relative', textAlign: 'center' }}
          >
            <Link
              to={`/category/${encodeURIComponent(item.primary_categories_name)}`}
            >
              <img
                src={item.image || defaultImg}
                alt={item.primary_categories_name}
                className="img-fluid border p-2"
                style={{
                  width: '100%',
                  height: '180px', // Fixed height for consistency
                  objectFit: 'contain',
                }}
                onError={(e) => {
                  e.currentTarget.src = defaultImg
                }}
              />
            </Link>
            <div className="category-detail" style={{ padding: '10px' }}>
              <h4
                style={{
                  fontSize: '16px',
                  margin: '0',
                  textTransform: 'capitalize',
                }}
              >
                {item.primary_categories_name}
              </h4>
            </div>
          </div>
        </div>
      </div>
    ))

  return (
    <>
      <div className="title8 section-big-pt-space text-center my-4">
        <h4 className="text-uppercase font-weight-bold">Trending Category</h4>
      </div>

      <section className="category3 section-big-pb-space">
        <div className="container-fluid px-md-5">
          {' '}
          {/* Fluid container with padding */}
          <div className="row">
            {/* First Slider Row */}
            <div className="col-12 mb-3">
              <Slider key={sliderKey} ref={sliderRef} {...settings}>
                {renderSlides(categoriesRow1)}
              </Slider>
            </div>

            {/* Second Slider Row */}
            <div className="col-12 mt-2">
              <Slider {...settings}>{renderSlides(categoriesRow2)}</Slider>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Category

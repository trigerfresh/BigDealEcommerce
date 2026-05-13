import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import { Link, useLocation } from 'react-router-dom'

const SaleBanner = () => {
  const [categories, setCategories] = useState([])
  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)

  const location = useLocation()
  const sliderRef = useRef(null)

  // ✅ width-based slides fix
  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 1
    if (width < 768) return 2
    if (width < 992) return 2
    return 4
  }

  // ✅ fetch data
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:2600/api/categories')
        setCategories(response.data.data || [])
      } catch (err) {
        console.error(err)
      }
    }
    fetchCategories()
  }, [])

  // ✅ set slides on mount + resize
  useEffect(() => {
    const handleResize = () => {
      setSlidesToShow(getSlides())
    }

    handleResize() // initial
    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // ✅ MAIN FIX (BACK + REFRESH)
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

  return (
    <>
      <div className="title8 section-big-pt-space">
        <h4 style={{ fontFamily: "'PT Sans', sans-serif" }}>our category</h4>
      </div>

      <section className="category4 section-big-pb-space">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 pr-0" style={{ overflow: 'hidden' }}>
              <Slider
                key={sliderKey}
                ref={sliderRef}
                {...settings}
                className="category-slide5two no-arrow"
              >
                {categories.map((cat) => (
                  <div key={cat.id}>
                    <div
                      className="category-box"
                      style={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <Link
                        to={`/category/${encodeURIComponent(
                          cat.primary_categories_name,
                        )}`}
                      >
                        <img
                          src={
                            cat.image && !cat.image.includes('null')
                              ? cat.image
                              : '../assets/images/mega-store/category/1.jpg'
                          }
                          alt={cat.primary_categories_name}
                          className="img-fluid border p-2"
                          style={{ height: '200px' }}
                        />
                      </Link>

                      <div className="category-detail">
                        <h2
                          style={{
                            fontFamily: "'PT Sans', sans-serif",
                            fontSize: window.innerWidth < 992 ? '20px' : '15px',
                          }}
                        >
                          {cat.primary_categories_name}
                        </h2>

                        <ul style={{ fontFamily: "'PT Sans', sans-serif" }}>
                          {(cat.subcategories || [])
                            .slice(0, 3)
                            .map((sub, i) => (
                              <li key={i}>{sub.name}</li>
                            ))}
                        </ul>

                        <Link
                          to={`/category/${encodeURIComponent(
                            cat.primary_categories_name,
                          )}`}
                          className="btn btn-rounded btn-md btn-block"
                        >
                          shop now
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default SaleBanner

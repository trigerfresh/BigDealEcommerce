import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import defaultImg from './2.jpg'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { Link } from 'react-router-dom'

const CategoryProductTab1 = () => {
  const [activeTabId, setActiveTabId] = useState(null)
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [hoveredId, setHoveredId] = useState(null)

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
  const sliderRef = useRef(null)

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 1
    if (width < 768) return 2
    if (width < 992) return 3
    return 5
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

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/categories')
        const data = await res.json()

        const categoryList = data.data || []

        setCategories(categoryList)

        // ✅ FIX: Correct condition
        if (categoryList.length > 0) {
          setActiveTabId(categoryList[0].id)
        }
      } catch (err) {
        console.error('Error fetching categories:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  const settings = {
    arrows: false,
    dots: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
  }

  const activeCategoryData = categories.find((cat) => cat.id === activeTabId)

  if (loading) {
    return <div className="text-center py-5">Loading...</div>
  }

  return (
    <>
      {/* Tabs Section */}
      <section className="section-pt-space">
        <div className="tab-product-main border">
          <div className="tab-prodcut-contain">
            <Slider key={sliderKey} ref={sliderRef} {...settings}>
              {categories.map((item) => (
                <div key={item.id}>
                  <ul className="tabs tab-title">
                    <li
                      className={activeTabId === item.id ? 'current' : ''}
                      onClick={() => setActiveTabId(item.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <a
                        href="#!"
                        onClick={(e) => e.preventDefault()}
                        style={{
                          fontSize: window.innerWidth < 576 ? '20px' : ' ',
                        }}
                      >
                        {item.primary_categories_name}
                      </a>
                    </li>
                  </ul>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-4">
        <div className="container-fluid p-2">
          <div className="row g-3">
            <div className="col-xl-3 col-lg-4 m-1">
              {activeCategoryData && (
                <div
                  className="card border-0 shadow-sm h-80"
                  onMouseEnter={() => setHoveredId(activeCategoryData.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    width: '240px',
                  }}
                >
                  <div
                    className="position-relative d-flex align-items-center justify-content-center mb-2 p-2"
                    style={{ height: '250px' }}
                  >
                    <Link
                      to={`/category/${encodeURIComponent(
                        activeCategoryData.primary_categories_name,
                      )}`}
                    >
                      <img
                        src={
                          hoveredId === activeCategoryData.id &&
                          activeCategoryData.image2
                            ? activeCategoryData.image2
                            : activeCategoryData.image
                        }
                        alt={activeCategoryData.name}
                        className="img-fluid  border"
                        style={{
                          height: '100%', // ✅ full container height
                          width: '100%',
                          objectFit: 'cover', // ✅ no crop, no overlap
                          transition: '0.3s ease',
                        }}
                        onError={(e) => {
                          e.target.src = defaultImg
                        }}
                      />
                    </Link>

                    {/* {hoveredId === activeCategoryData.id && (
                      <div className="position-absolute bottom-0 start-50 translate-middle-x mb-2 d-flex gap-2">
                        <div
                          className="bg-white shadow d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                        >
                          <i className="fa fa-shopping-cart"></i>
                        </div>
                        <div
                          className="bg-white shadow d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                        >
                          <i className="fa fa-eye"></i>
                        </div>
                        <div
                          className="bg-white shadow d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                        >
                          <i className="fa fa-heart"></i>
                        </div>
                      </div>
                    )} */}
                  </div>

                  <div className="d-flex justify-content-between align-items-start p-2">
                    <div>
                      {/* <div className="text-warning small">
                        {[...Array(4)].map((_, i) => (
                          <i key={i} className="fa fa-star me-1"></i>
                        ))}
                        <i className="fa fa-star-o"></i>
                      </div> */}
                      <Link
                        to={`/category/${encodeURIComponent(
                          activeCategoryData.primary_categories_name,
                        )}`}
                      >
                        <h6
                          className="fw-semibold mb-1"
                          style={{
                            fontWeight: '700',
                            color: '#444444',
                            fontSize:
                              window.innerWidth < 576 ? '20px' : '15px ',
                          }}
                        >
                          {activeCategoryData.primary_categories_name}
                        </h6>
                      </Link>
                    </div>
                    <div className="text-end">
                      <div className="text-muted text-decoration-line-through small">
                        {/* {activeCategoryData.price || '$120.00'} */}
                      </div>
                      <div className="text-danger fw-bold fs-5">
                        <p
                          style={{
                            color: '#2690e4',
                          }}
                        >
                          {/* {activeCategoryData.price || '$90.00'} */}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default CategoryProductTab1

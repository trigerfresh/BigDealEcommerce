import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { Link } from 'react-router-dom'

const Categoryu_Products = () => {
  const [hoveredId, setHoveredId] = useState(null)
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState(null)
  const [loading, setLoading] = useState(true)

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
  const sliderRef = useRef(null)

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 1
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

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/categories')
        const data = await res.json()
        setCategories(data.data || [])
        if (data.data && data.data.length > 0) {
          setActiveCategory(data.data[0])
        }
      } catch (err) {
        console.error('Error fetching categories:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchCategories()
  }, [])

  // --- Responsive Slider Settings ---
  const categorySettings = {
    dots: false,
    arrows: false,
    infinite: categories.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  const displaySlots = categories.filter((cat) => activeCategory?.id === cat.id)

  // --- Styles ---
  const cardStyle = {
    height: '340px',
    background: '#ffffff',
    width: '250px',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: '10px',
    // border: '1px solid #777',
    boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)',
  }

  const imageWrapper = {
    position: 'relative',
    width: '100%',
    height: '250px',
    marginBottom: '10px',
  }

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    transition: 'opacity 0.4s ease',
    border: '1px solid #444444',
  }

  const buttonStyle = {
    position: 'absolute',
    bottom: '15px',
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#ff6a00',
    color: '#fff',
    border: 'none',
    padding: '8px',
    cursor: 'pointer',
    width: '100%',
    zIndex: 2,
    fontWeight: '700',
  }

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        padding: '40px',
      }}
    >
      {/* CATEGORY TABS */}
      <section
        style={{
          width: '95%',
          margin: '0 auto',
          borderBottom: '1px solid #eee',
        }}
      >
        <Slider key={sliderKey} ref={sliderRef} {...categorySettings}>
          {categories.map((cat) => (
            <div
              key={cat.id || cat._id}
              onClick={() => setActiveCategory(cat)}
              style={{ outline: 'none' }}
            >
              <div
                style={{
                  textAlign: 'center',
                  cursor: 'pointer',
                  padding: '20px 5px',
                  fontWeight: 'bold',
                  fontSize: 'clamp(12px, 2vw, 15px)', // Font size screen ke hisab se adjust hoga
                  color: activeCategory?.id === cat.id ? '#ff6a00' : '#333',
                  borderBottom:
                    activeCategory?.id === cat.id
                      ? '3px solid #ff6a00'
                      : '3px solid transparent',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                }}
              >
                {cat.primary_categories_name}
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* PRODUCTS GRID */}
      <div
        style={{
          width: '95%',
          margin: '20px auto',
        }}
      >
        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', // Auto responsive columns
              gap: '15px',
            }}
          >
            {displaySlots.map((item, index) => (
              <div
                key={index}
                style={{ visibility: item ? 'visible' : 'hidden' }}
              >
                {item && (
                  <div
                    style={cardStyle}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <div style={imageWrapper}>
                      <Link
                        Link
                        to={`/category/${encodeURIComponent(item.primary_categories_name)}`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            ...imageStyle,
                            opacity: hoveredId === item.id ? 0.7 : 1,
                          }}
                        />
                      </Link>
                      {hoveredId === item.id && (
                        <>
                          <div
                            style={{
                              position: 'relative',
                              right: '-182px',
                              top: '-256px',
                              display: 'flex',
                              flexDirection: 'column',
                            }}
                          >
                            <div
                              style={{
                                width: '55px',
                                height: '35px',
                                background: '#fff',
                                border: '1px solid #eee',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <i className="fa fa-heart"></i>
                            </div>
                            <div
                              style={{
                                width: '55px',

                                height: '35px',
                                background: '#fff',
                                border: '1px solid #eee',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <i className="fa fa-shopping-cart"></i>
                            </div>
                            <div
                              style={{
                                width: '55px',
                                height: '35px',
                                background: '#fff',
                                border: '1px solid #eee',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <i className="fa fa-retweet"></i>
                            </div>
                            <div
                              style={{
                                width: '55px',
                                height: '35px',
                                background: '#fff',
                                border: '1px solid #eee',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <i className="fa fa-eye"></i>
                            </div>
                          </div>
                          <button style={buttonStyle}>Add to Cart</button>
                        </>
                      )}
                    </div>
                    <div style={{ color: '#ffb400', fontSize: '18px' }}>
                      ★ ★ ★ ★ ★
                    </div>
                    <div style={{ fontWeight: '600', marginTop: '10px' }}>
                      {item.primary_categories_name}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Categoryu_Products

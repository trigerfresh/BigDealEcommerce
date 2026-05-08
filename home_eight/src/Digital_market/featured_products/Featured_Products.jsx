import React, { useState, useEffect, useRef } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import download from './download.jfif'
import { Link } from 'react-router-dom'

const Featured_Products = () => {
  const [featureProducts, setFeatureProducts] = useState([])

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)
  const sliderRef = useRef(null)

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 2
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

  // Slider configuration settings
  const settings = {
    dots: false,
    arrows: false,
    infinite: featureProducts.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  // API se data fetch karne ke liye useEffect
  useEffect(() => {
    fetch('http://localhost:2600/api/newProduct')
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          // Hum sirf wo products filter kar rahe hain jinme image1 available ho
          const productsWithImages = json.data.filter(
            (item) => item.image1 !== null,
          )
          setFeatureProducts(productsWithImages)
        }
      })
      .catch((err) => console.error('Error fetching featured products:', err))
  }, [])

  return (
    <>
      <div className="title7 section-big-pt-space ">
        <h3>new products</h3>
        <div className="line"></div>
      </div>

      <section className="key-feature b-g-white">
        <div className="container">
          <div className="row">
            <div className="col-12 pr-0">
              <div className="feature-slide no-arrow mb--5">
                {featureProducts.length > 0 ? (
                  <Slider {...settings}>
                    {featureProducts.map((item) => (
                      <div key={item.id}>
                        <div
                        // style={{
                        //   width: '100%',
                        //   display: 'inline-block',
                        // }}
                        >
                          <div
                            className="key-feature-contain border"
                            style={{
                              boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)',
                              // padding: '5px',
                            }}
                          >
                            <Link to={`/newProduct/${item.productid}`}>
                              <img
                                src={item.image1 || download} // API se aane wali image1 use kar rahe hain
                                alt={item.title}
                                className="img-fluid border"
                                style={{
                                  height: '100px',
                                  objectFit: 'contain',
                                  width: '500px',
                                }} // UI consistency ke liye
                                onError={(e) => {
                                  e.target.src = download
                                }}
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </Slider>
                ) : (
                  <div className="text-center">Loading products...</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Featured_Products

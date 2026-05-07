import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { useLocation } from 'react-router-dom'

const Blog = () => {
  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(4)

  const location = useLocation()
  const sliderRef = useRef(null)

  // ✅ width-based slides fix
  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 1
    if (width < 768) return 1
    if (width < 992) return 2
    return 3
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

  const blogs = [
    {
      img: '../assets/images/layout-1/blog/1.jpg',
      title: 'we bring you the best',
    },
    {
      img: '../assets/images/layout-1/blog/2.jpg',
      title: 'we know that buying items',
    },
    {
      img: '../assets/images/layout-1/blog/3.jpg',
      title: 'Latest News Post',
    },
  ]

  const settings = {
    dots: false,
    infinite: blogs.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    arrows: false,
  }

  return (
    <section className="blog">
      <div className="title3">
        <h4>latest blog</h4>
      </div>

      <div className="container">
        <div className="row">
          <div className="col pr-0">
            <div className="blog-slide no-arrow">
              {/* ✅ REAL SLIDER */}
              <Slider key={sliderKey} ref={sliderRef} {...settings}>
                {blogs.map((blog, index) => (
                  <div key={index}>
                    <div style={{ width: '100%', display: 'inline-block' }}>
                      <div className="blog-contain">
                        <div className="blog-img">
                          <a href="#">
                            <img
                              src={blog.img}
                              alt="blog"
                              className="img-fluid w-100"
                            />
                          </a>
                        </div>

                        <div className="blog-details">
                          <a href="#">
                            <h4>{blog.title}</h4>
                          </a>
                          <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Curabitur eleifend a massa rhoncus gravida.
                          </p>
                          <span>
                            <a href="#">read more</a>
                          </span>
                        </div>

                        <div className="blog-label">
                          <p>25 july 2018</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Blog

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
    if (width < 768) return 2
    if (width < 992) return 3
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
    { img: '1.jpg', title: 'the next big thing' },
    { img: '2.jpg', title: 'ten quick tips' },
    { img: '3.jpg', title: 'why is everyone' },
    { img: '4.jpg', title: 'trends in farming to watch' },
  ]

  const settings = {
    dots: false,
    arrows: false,
    infinite: blogs.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  return (
    <>
      <div className="title8">
        <h4>latest blog</h4>
      </div>

      <section className="blog section-big-mb-space">
        <div className="custom-container">
          <Slider
            key={sliderKey}
            ref={sliderRef}
            {...settings}
            className="blog-slide-4"
          >
            {blogs.map((item, index) => (
              <div key={index}>
                <div className="blog-contain">
                  <div className="blog-img">
                    <a href="#">
                      <img
                        src={`../assets/images/farming/blog/${item.img}`}
                        alt="blog"
                        className="img-fluid w-100"
                      />
                    </a>
                  </div>

                  <div className="blog-details-2">
                    <a href="#">
                      <h4>{item.title}</h4>
                    </a>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    </p>
                    <a href="#" className="btn btn-normal btn-xs btn-outline">
                      read more
                    </a>
                  </div>

                  <div className="blog-label1 square">
                    27 <br /> nov
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>
    </>
  )
}

export default Blog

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
    if (width < 768) return 3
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

  const blogData = [
    {
      id: 1,
      title: 'Simple Guidance Kids.',
      img: '../assets/images/kids/blog/1.jpg',
      date: '27',
      month: 'nov',
    },
    {
      id: 2,
      title: 'fashion suitable.',
      img: '../assets/images/kids/blog/2.jpg',
      date: '27',
      month: 'nov',
    },
    {
      id: 3,
      title: 'the hidden agenda.',
      img: '../assets/images/kids/blog/3.jpg',
      date: '27',
      month: 'nov',
    },
    {
      id: 4,
      title: 'Simple Guidance Kids.',
      img: '../assets/images/kids/blog/4.jpg',
      date: '27',
      month: 'nov',
    },
    {
      id: 5,
      title: 'Kids Fashion Famous.',
      img: '../assets/images/kids/blog/5.jpg',
      date: '27',
      month: 'nov',
    },
  ]

  // Slider settings
  const settings = {
    dots: false,
    arrows: false,
    infinite: blogData.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  return (
    <>
      <div className="title8 section-big-my-space ">
        <h4>letest blog</h4>
      </div>
      <section className="blog section-big-pb-space">
        <div className="custom-container">
          <div className="row">
            <div className="col pr-0">
              {/* Slider Component starts here */}
              <Slider
                key={sliderKey}
                ref={sliderRef}
                {...settings}
                className="blog-slide-4"
              >
                {blogData.map((item) => (
                  <div key={item.id}>
                    <div style={{ width: '100%', display: 'inline-block' }}>
                      <div className="blog-contain">
                        <div className="blog-img">
                          <a href="#">
                            <img
                              src={item.img}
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
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Curabitur eleifend a massa rhoncus gravida.
                          </p>
                          <a
                            href="#"
                            className="btn btn-normal btn-xs btn-outline"
                          >
                            read more
                          </a>
                        </div>
                        <div className="blog-label1 square">
                          {item.date} <br />
                          {item.month}
                        </div>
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

export default Blog

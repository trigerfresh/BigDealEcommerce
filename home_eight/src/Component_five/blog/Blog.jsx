import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { useLocation } from 'react-router-dom'

const Blog = () => {
  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(3)

  const location = useLocation()
  const sliderRef = useRef(null)

  // ✅ width-based slides fix
  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 2
    if (width < 768) return 2
    if (width < 992) return 2
    return 2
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

  // Blog data to avoid repetitive JSX
  const blogPosts = [
    {
      id: 1,
      img: '../assets/images/layout-5/blog/2.jpg',
      title: 'we buying items',
      date: '25 july 2018',
    },
    {
      id: 2,
      img: '../assets/images/layout-5/blog/3.jpg',
      title: 'Latest News Post',
      date: '25 july 2018',
    },
    {
      id: 3,
      img: '../assets/images/layout-5/blog/1.jpg',
      title: 'we bring the best',
      date: '25 july 2018',
    },
    {
      id: 4,
      img: '../assets/images/layout-5/blog/5.jpg',
      title: 'Latest News Post',
      date: '25 july 2018',
    },
  ]

  // Slider settings
  const settings = {
    dots: false,
    arrows: false,
    infinite: blogPosts.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
  }

  return (
    <section className="blog">
      <div className="custom-container">
        <div className="row">
          <div className="col-12">
            <div className="title3">
              <h4>recent blog post</h4>
            </div>
          </div>
          <div className="col-12 pr-0">
            <div className="blog-slide-4 no-arrow">
              <Slider key={sliderKey} ref={sliderRef} {...settings}>
                {blogPosts.map((post) => (
                  <div key={post.id}>
                    <div style={{ width: '100%', display: 'inline-block' }}>
                      <div className="blog-contain">
                        <div className="blog-img">
                          <a href="#">
                            <img
                              src={post.img}
                              alt="blog"
                              className="img-fluid"
                            />
                          </a>
                        </div>
                        <div className="blog-details">
                          <a href="blog(left-sidebar).html">
                            <h4>{post.title}</h4>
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
                          <p>{post.date}</p>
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

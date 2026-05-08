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
    {
      id: 1,
      image: '../assets/images/marketplace/blog/1.jpg',
      title: 'Never Mess With Digital Market',
    },
    {
      id: 2,
      image: '../assets/images/marketplace/blog/2.jpg',
      title: 'Moments To Remember',
    },
    {
      id: 3,
      image: '../assets/images/marketplace/blog/3.jpg',
      title: 'The Millionaire Guide',
    },
    {
      id: 4,
      image: '../assets/images/marketplace/blog/4.jpg',
      title: 'Five Things Nobody Told',
    },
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
      <div className="title7 section-big-pt-space">
        <h3>our latest news</h3>
        <div className="line"></div>
      </div>

      <section className="blog section-big-pb-space b-g-white blog-inverce">
        <div className="custom-container">
          <div className="row blog-block">
            <div className="col-12">
              <div className="blog-slide-4 no-arrow">
                <Slider key={sliderKey} ref={sliderRef} {...settings}>
                  {blogs.map((blog) => (
                    <div key={blog.id}>
                      <div
                        style={{
                          width: '100%',
                          display: 'inline-block',
                        }}
                      >
                        <div className="blog-contain blog-border">
                          <div className="blog-img">
                            <a href="blog-details.html">
                              <img
                                src={blog.image}
                                alt="blog"
                                className="img-fluid w-100"
                              />
                            </a>
                          </div>

                          <div className="blog-details-2">
                            <a href="blog-details.html">
                              <h4>{blog.title}</h4>
                            </a>

                            <p>
                              Lorem ipsum dolor sit amet, consectetur adipiscing
                              elit. Curabitur eleifend a massa rhoncus gravida.
                            </p>

                            <a
                              href="blog-details.html"
                              className="btn btn-rounded btn-xs"
                            >
                              read more
                            </a>
                          </div>

                          <div className="blog-label1">
                            27 <br />
                            nov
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
    </>
  )
}

export default Blog

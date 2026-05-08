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

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  }

  return (
    <>
      <div className="title4 ">
        <h4>
          latest <span>blog</span>
        </h4>
      </div>

      <section className="blog section-big-mb-space mb--5 ">
        <div className="custom-container">
          <div className="row">
            <div className="col pr-0">
              {/* ✅ React Slick Slider */}
              <Slider {...settings} className="blog-slide-4 no-arrow">
                {/* Slide 1 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/layout-6/blog/1.jpg"
                          alt="blog"
                          className="img-fluid w-100"
                        />
                      </a>
                    </div>
                    <div className="blog-details-2">
                      <a href="#">
                        <h4>Proin sit amet libero</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Slide 2 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/layout-6/blog/2.jpg"
                          alt="blog"
                          className="img-fluid w-100"
                        />
                      </a>
                    </div>
                    <div className="blog-details-2">
                      <a href="#">
                        <h4>We know that buying items</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Slide 3 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/layout-6/blog/3.jpg"
                          alt="blog"
                          className="img-fluid w-100"
                        />
                      </a>
                    </div>
                    <div className="blog-details-2">
                      <a href="#">
                        <h4>Proin sit amet libero</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Slide 4 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/layout-6/blog/4.jpg"
                          alt="blog"
                          className="img-fluid w-100"
                        />
                      </a>
                    </div>
                    <div className="blog-details-2">
                      <a href="#">
                        <h4>Latest News Post</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      </p>
                    </div>
                  </div>
                </div>
              </Slider>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Blog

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
      <div className="title8 section-big-my-space">
        <h4>
          our <span>letest blog</span>
        </h4>
      </div>

      <section className="blog section-big-pb-space">
        <div className="custom-container">
          <div className="row">
            <div className="col-12 pr-0">
              {/* Slider Added Here */}
              <Slider
                key={sliderKey}
                ref={sliderRef}
                {...settings}
                className="blog-slide-4 no-arrow"
              >
                {/* Slide 1 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/furniture1/blog/1.jpg"
                          alt="blog"
                          className="img-fluid"
                        />
                      </a>
                    </div>
                    <div className="blog-details">
                      <a href="#">
                        <h4>This Year The Year of Furniture.</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Curabitur eleifend a massa rhoncus gravida.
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

                {/* Slide 2 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/furniture1/blog/4.jpg"
                          alt="blog"
                          className="img-fluid"
                        />
                      </a>
                    </div>
                    <div className="blog-details">
                      <a href="#">
                        <h4>The Modern Rules Of Furniture.</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Curabitur eleifend a massa rhoncus gravida.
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

                {/* Slide 3 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/furniture1/blog/2.jpg"
                          alt="blog"
                          className="img-fluid"
                        />
                      </a>
                    </div>
                    <div className="blog-details">
                      <a href="#">
                        <h4>Why Is Furniture So Famous?</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Curabitur eleifend a massa rhoncus gravida.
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

                {/* Slide 4 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/furniture1/blog/3.jpg"
                          alt="blog"
                          className="img-fluid"
                        />
                      </a>
                    </div>
                    <div className="blog-details">
                      <a href="#">
                        <h4>How Can Increase Your Profit!</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Curabitur eleifend a massa rhoncus gravida.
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
              </Slider>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Blog

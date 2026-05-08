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
    <section className="blog section-big-pb-space">
      <div className="title8">
        <h4>letest blog</h4>
      </div>

      <div className="custom-container">
        <div className="row">
          <div className="col pr-0">
            <Slider
              {...settings}
              className="blog-slide-4 no-arrow slick-initialized slick-slider"
            >
              {/* Slide 1 */}
              <div className="slick-slide">
                <div
                  style={{
                    width: '100%',
                    display: 'inline-block',
                  }}
                >
                  <div className="blog-contain">
                    <div className="blog-img">
                      <img
                        src="../assets/images/tools/blog/1.jpg"
                        alt="blog"
                        className="img-fluid w-100"
                      />
                    </div>

                    <div className="blog-details-2 text-center">
                      <h4>so you've bought tools ... Now What?</h4>

                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      </p>
                    </div>

                    <div className="blog-label1">
                      27 <br />
                      nov
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide 2 */}
              <div className="slick-slide">
                <div
                  style={{
                    width: '100%',
                    display: 'inline-block',
                  }}
                >
                  <div className="blog-contain">
                    <div className="blog-img">
                      <img
                        src="../assets/images/tools/blog/2.jpg"
                        alt="blog"
                        className="img-fluid w-100"
                      />
                    </div>

                    <div className="blog-details-2 text-center">
                      <h4>7 Simple Secrets to Totally Rocking Your Tools</h4>

                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      </p>
                    </div>

                    <div className="blog-label1">
                      27 <br />
                      nov
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide 3 */}
              <div className="slick-slide">
                <div
                  style={{
                    width: '100%',
                    display: 'inline-block',
                  }}
                >
                  <div className="blog-contain">
                    <div className="blog-img">
                      <img
                        src="../assets/images/tools/blog/3.jpg"
                        alt="blog"
                        className="img-fluid w-100"
                      />
                    </div>

                    <div className="blog-details-2 text-center">
                      <h4>Meet the Steve Jobs of the Tools Industry</h4>

                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      </p>
                    </div>

                    <div className="blog-label1">
                      27 <br />
                      nov
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide 4 */}
              <div className="slick-slide">
                <div
                  style={{
                    width: '100%',
                    display: 'inline-block',
                  }}
                >
                  <div className="blog-contain">
                    <div className="blog-img">
                      <img
                        src="../assets/images/tools/blog/4.jpg"
                        alt="blog"
                        className="img-fluid w-100"
                      />
                    </div>

                    <div className="blog-details-2 text-center">
                      <h4>9 Signs You Sell Tools for a Living</h4>

                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      </p>
                    </div>

                    <div className="blog-label1">
                      27 <br />
                      nov
                    </div>
                  </div>
                </div>
              </div>
            </Slider>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Blog

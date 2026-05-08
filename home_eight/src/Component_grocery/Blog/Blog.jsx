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
      <div className="title8  section-big-pt-space ">
        <h4>latest blog</h4>
      </div>

      <section className="blog  section-big-pb-space">
        <div className="custom-container">
          <div className="row">
            <div className="col pr-0">
              {/* 🔥 Slider Added Here */}
              <Slider
                key={sliderKey}
                ref={sliderRef}
                {...settings}
                className="blog-slide-4 no-arrow"
              >
                {/* KEEP YOUR EXISTING BLOG ITEMS ONLY (REMOVE slick-track, slick-slide, slick-cloned wrappers) */}

                {/* Blog 1 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/grocery/blog/1.jpg"
                          alt="blog"
                          className="img-fluid w-100"
                        />
                      </a>
                    </div>
                    <div className="blog-details-2 text-center">
                      <a href="#">
                        <h4>This Is Why Spices.</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Curabitur eleifend a massa rhoncus gravida.
                      </p>
                      <a href="#" className="btn btn-rounded btn-xs">
                        read more
                      </a>
                    </div>
                    <div className="blog-label1">
                      27 <br /> nov
                    </div>
                  </div>
                </div>

                {/* Blog 2 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/grocery/blog/2.jpg"
                          alt="blog"
                          className="img-fluid w-100"
                        />
                      </a>
                    </div>
                    <div className="blog-details-2 text-center">
                      <a href="#">
                        <h4>Seven Tips To Avoid.</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Curabitur eleifend a massa rhoncus gravida.
                      </p>
                      <a href="#" className="btn btn-rounded btn-xs">
                        read more
                      </a>
                    </div>
                    <div className="blog-label1">
                      27 <br /> nov
                    </div>
                  </div>
                </div>

                {/* Blog 3 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/grocery/blog/3.jpg"
                          alt="blog"
                          className="img-fluid w-100"
                        />
                      </a>
                    </div>
                    <div className="blog-details-2 text-center">
                      <a href="#">
                        <h4>Ten Preparations Should</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Curabitur eleifend a massa rhoncus gravida.
                      </p>
                      <a href="#" className="btn btn-rounded btn-xs">
                        read more
                      </a>
                    </div>
                    <div className="blog-label1">
                      27 <br /> nov
                    </div>
                  </div>
                </div>

                {/* Blog 4 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/grocery/blog/4.jpg"
                          alt="blog"
                          className="img-fluid w-100"
                        />
                      </a>
                    </div>
                    <div className="blog-details-2 text-center">
                      <a href="#">
                        <h4>Seven Outrageous Ideas.</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Curabitur eleifend a massa rhoncus gravida.
                      </p>
                      <a href="#" className="btn btn-rounded btn-xs">
                        read more
                      </a>
                    </div>
                    <div className="blog-label1">
                      27 <br /> nov
                    </div>
                  </div>
                </div>

                {/* Blog 5 */}
                <div>
                  <div className="blog-contain">
                    <div className="blog-img">
                      <a href="#">
                        <img
                          src="../assets/images/grocery/blog/4.jpg"
                          alt="blog"
                          className="img-fluid w-100"
                        />
                      </a>
                    </div>
                    <div className="blog-details-2 text-center">
                      <a href="#">
                        <h4>Seven Outrageous Ideas.</h4>
                      </a>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Curabitur eleifend a massa rhoncus gravida.
                      </p>
                      <a href="#" className="btn btn-rounded btn-xs">
                        read more
                      </a>
                    </div>
                    <div className="blog-label1">
                      27 <br /> nov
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

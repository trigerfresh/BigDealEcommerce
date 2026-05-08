import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { useLocation } from 'react-router-dom'

const New_Letter = () => {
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

  const blogData = [
    {
      img: '../assets/images/pets/blog/1.jpg',
      title: 'where is the best pet?',
    },
    {
      img: '../assets/images/pets/blog/2.jpg',
      title: 'the ugly truth about pet',
    },
    {
      img: '../assets/images/pets/blog/3.jpg',
      title: 'the ultimate secret of pet',
    },
    {
      img: '../assets/images/pets/blog/4.jpg',
      title: 'rules not to follow about pet',
    },
  ]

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
      <div className="title4 ">
        <h4>
          our <span>news letter</span>
        </h4>
      </div>

      <section className="blog section-big-pb-space">
        <div className="custom-container">
          <div className="row">
            <div className="col pr-0">
              <Slider
                key={sliderKey}
                ref={sliderRef}
                {...settings}
                className="blog-slide-4 no-arrow"
              >
                {blogData.map((blog, index) => (
                  <div key={index}>
                    <div style={{ width: '100%', display: 'inline-block' }}>
                      <div className="blog-contain">
                        <div className="blog-img">
                          <a href="blog-details.html">
                            <img
                              src={blog.img}
                              alt="blog"
                              className="img-fluid w-100"
                            />
                          </a>
                        </div>

                        <div className="blog-details-2 text-center">
                          <a href="blog-details.html">
                            <h4>{blog.title}</h4>
                          </a>

                          <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Curabitur eleifend a massa rhoncus gravida.
                          </p>

                          <a
                            href="blog-details.html"
                            className="btn btn-normal btn-xs btn-outline"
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
      </section>
    </>
  )
}

export default New_Letter

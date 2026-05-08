import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { useLocation } from 'react-router-dom'

const Team = () => {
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
      <div className="title8 section-big-pt-space">
        <h4>our team</h4>
      </div>

      <section className="team1 section-big-mb-space">
        <div className="custom-container">
          <div className="row">
            <div className="col-12 pr-0">
              <Slider
                key={sliderKey}
                ref={sliderRef}
                {...settings}
                className="team-slide4 no-arrow"
              >
                {/* Team 1 */}
                <div>
                  <div className="team-box">
                    <div className="img-wrraper">
                      <img
                        src="../assets/images/grocery/team/1.jpg"
                        alt="team"
                        className="img-fluid"
                      />
                    </div>
                    <div className="team-detail">
                      <h3>mark jecno</h3>
                      <h5>mark jecno</h5>
                      <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing
                        elit. Placeat quisquam optio quidem, quasi consectetur.
                      </p>
                      <ul>
                        <li className="fb-color">
                          <a href="#" tabIndex="-1">
                            {' '}
                            <i className="ti-facebook"></i>
                          </a>
                        </li>
                        <li className="twt-color">
                          {' '}
                          <a href="#" tabIndex="-1">
                            <i className="ti-twitter-alt"></i>
                          </a>
                        </li>
                        <li className="print-color">
                          {' '}
                          <a href="#" tabIndex="-1">
                            <i className="ti-pinterest"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Team 2 */}
                <div>
                  <div className="team-box">
                    <div className="img-wrraper">
                      <img
                        src="../assets/images/grocery/team/2.jpg"
                        alt="team"
                        className="img-fluid"
                      />
                    </div>
                    <div className="team-detail">
                      <h3>mark jecno</h3>
                      <h5>mark jecno</h5>
                      <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing
                        elit. Placeat quisquam optio quidem, quasi consectetur.
                      </p>
                      <ul>
                        <li className="fb-color">
                          <a href="#" tabIndex="-1">
                            {' '}
                            <i className="ti-facebook"></i>
                          </a>
                        </li>
                        <li className="twt-color">
                          {' '}
                          <a href="#" tabIndex="-1">
                            <i className="ti-twitter-alt"></i>
                          </a>
                        </li>
                        <li className="print-color">
                          {' '}
                          <a href="#" tabIndex="-1">
                            <i className="ti-pinterest"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Team 3 */}
                <div>
                  <div className="team-box">
                    <div className="img-wrraper">
                      <img
                        src="../assets/images/grocery/team/3.jpg"
                        alt="team"
                        className="img-fluid"
                      />
                    </div>
                    <div className="team-detail">
                      <h3>mark jecno</h3>
                      <h5>mark jecno</h5>
                      <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing
                        elit. Placeat quisquam optio quidem, quasi consectetur.
                      </p>
                      <ul>
                        <li className="fb-color">
                          <a href="#" tabIndex="-1">
                            {' '}
                            <i className="ti-facebook"></i>
                          </a>
                        </li>
                        <li className="twt-color">
                          {' '}
                          <a href="#" tabIndex="-1">
                            <i className="ti-twitter-alt"></i>
                          </a>
                        </li>
                        <li className="print-color">
                          {' '}
                          <a href="#" tabIndex="-1">
                            <i className="ti-pinterest"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Team 4 */}
                <div>
                  <div className="team-box">
                    <div className="img-wrraper">
                      <img
                        src="../assets/images/grocery/team/4.jpg"
                        alt="team"
                        className="img-fluid"
                      />
                    </div>
                    <div className="team-detail">
                      <h3>mark jecno</h3>
                      <h5>mark jecno</h5>
                      <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing
                        elit. Placeat quisquam optio quidem, quasi consectetur.
                      </p>
                      <ul>
                        <li className="fb-color">
                          <a href="#" tabIndex="-1">
                            {' '}
                            <i className="ti-facebook"></i>
                          </a>
                        </li>
                        <li className="twt-color">
                          {' '}
                          <a href="#" tabIndex="-1">
                            <i className="ti-twitter-alt"></i>
                          </a>
                        </li>
                        <li className="print-color">
                          {' '}
                          <a href="#" tabIndex="-1">
                            <i className="ti-pinterest"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Team 5 */}
                <div>
                  <div className="team-box">
                    <div className="img-wrraper">
                      <img
                        src="../assets/images/grocery/team/5.jpg"
                        alt="team"
                        className="img-fluid"
                      />
                    </div>
                    <div className="team-detail">
                      <h3>mark jecno</h3>
                      <h5>mark jecno</h5>
                      <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing
                        elit. Placeat quisquam optio quidem, quasi consectetur.
                      </p>
                      <ul>
                        <li className="fb-color">
                          <a href="#" tabIndex="-1">
                            {' '}
                            <i className="ti-facebook"></i>
                          </a>
                        </li>
                        <li className="twt-color">
                          {' '}
                          <a href="#" tabIndex="-1">
                            <i className="ti-twitter-alt"></i>
                          </a>
                        </li>
                        <li className="print-color">
                          {' '}
                          <a href="#" tabIndex="-1">
                            <i className="ti-pinterest"></i>
                          </a>
                        </li>
                      </ul>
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

export default Team

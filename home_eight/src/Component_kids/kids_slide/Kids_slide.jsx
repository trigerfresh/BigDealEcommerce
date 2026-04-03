import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Kids_slide = () => {
  const [slide1, setSlide1] = useState(null)
  const [slide2, setSlide2] = useState(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    fetch('http://localhost:2600/api/banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length >= 2) {
          setSlide1(data.data[0])
          setSlide2(data.data[1])
        }
      })
      .catch((err) => console.error('Error fetching banners:', err))
  }, [])

  const settings = {
    arrows: false,
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  }

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    opacity: isHovered ? 1 : 0,
    visibility: isHovered ? 'visible' : 'hidden',
    transition: 'all 0.5s ease',
    zIndex: 1,
  }

  // Text ko perfect center mein laane ke liye absolute logic
  const contentHoverStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: isHovered ? 'translate(-50%, -50%)' : 'translate(-50%, -40%)',
    width: '100%',
    textAlign: 'center',
    zIndex: 2,
    opacity: isHovered ? 1 : 0,
    transition: 'all 0.5s ease-in-out',
    display: 'block',
    margin: '0 auto',
  }

  return (
    <section className="kids-slide">
      <div
        className="slide-1 no-arrow"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ position: 'relative', overflow: 'hidden' }}
      >
        <Slider {...settings}>
          {/* Slide 1 */}
          {slide1 && (
            <div className="item">
              <div
                className="slide-main bg-size"
                style={{
                  backgroundImage: `url("${slide1.image}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center center',
                  height: '450px',
                  position: 'relative',
                  display: 'block', // Flex ko hata kar block kiya taaki absolute content sahi chale
                }}
              >
                <div style={overlayStyle}></div>

                {/* Content Div ko slide-main ke andar rakha hai */}
                <div style={contentHoverStyle}>
                  <h2 style={{ color: slide1.title_color, margin: '5px 0' }}>
                    {slide1.title.split(' ').slice(0, 2).join(' ')}
                  </h2>
                  <h2
                    style={{
                      color: slide1.title_color,
                      fontSize: '40px',
                      fontWeight: 'bold',
                    }}
                  >
                    {slide1.title.split(' ').slice(2, 4).join(' & ')}
                  </h2>
                  <h3 style={{ color: '#fff', margin: '10px 0' }}>
                    {slide1.title.split(' ').slice(4, 9).join(' ')}
                  </h3>
                  <a
                    href={slide1.url}
                    className="btn btn-rounded"
                    style={{
                      // backgroundColor: '#ff6a00',
                      color: '#fff',
                      border: 'none',
                      padding: '10px 30px',
                      display: 'inline-block',
                      marginTop: '15px',
                    }}
                  >
                    Shop Now
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Slide 2 */}
          {slide2 && (
            <div className="item">
              <div
                className="slide-main bg-size"
                style={{
                  backgroundImage: `url("${slide2.image}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center center',
                  height: '450px',
                  position: 'relative',
                  display: 'block',
                }}
              >
                <div style={overlayStyle}></div>

                <div style={contentHoverStyle}>
                  {/* <h4 style={{ color: '#fff', margin: '5px 0' }}>
                    {slide2.title.split(' ').slice(0, 2).join(' ')}
                  </h4> */}
                  <h4
                    style={{
                      color: slide1.title_color,
                      fontSize: '40px',
                      fontWeight: 'bold',
                    }}
                  >
                    {slide2.title.split(' ').slice(1, 10).join(' & ')}
                  </h4>
                  {/* <h3 style={{ color: '#fff', margin: '10px 0' }}>
                    {slide2.title.split(' ').slice(4, 9).join(' ')}
                  </h3> */}
                  <a
                    href={slide2.url}
                    className="btn btn-rounded"
                    style={{
                      // backgroundColor: '#ff6a00',
                      color: '#fff',
                      border: 'none',
                      padding: '10px 30px',
                      display: 'inline-block',
                      marginTop: '15px',
                    }}
                  >
                    Shop Now
                  </a>
                </div>
              </div>
            </div>
          )}
        </Slider>
      </div>
    </section>
  )
}

export default Kids_slide

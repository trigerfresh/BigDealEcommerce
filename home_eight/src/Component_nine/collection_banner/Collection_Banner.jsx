import React, { useEffect, useState } from 'react'

const Collection_Banner = () => {
  const [slide1, setSlide1] = useState(null)
  const [slide2, setSlide2] = useState(null)
  const [slide3, setSlide3] = useState(null)
  const [slide4, setSlide4] = useState(null)

  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setSlide1(data.data[0])
        setSlide2(data.data[1])
        setSlide3(data.data[2])
        setSlide4(data.data[3])
      })
      .catch((err) => console.error(err))
  }, [])

  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    // zIndex: 5,

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',

    opacity: isHovered ? 1 : 0,
    visibility: isHovered ? 'visible' : 'hidden',

    transition: 'all 0.4s ease-in-out',

    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    cursor: 'pointer',
  })

  return (
    <section className="collection-banner b-g-white section-py-space">
      <div className="custom-container">
        <div className="row collection-p2">
          <div className="col-md-8">
            <div className="row">
              <div className="col-md-6">
                <div
                  className="collection-banner-main p-left banner-13 banner-style1 collection-color1 border"
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                  }} // Position relative zaroori hai
                  onMouseEnter={() => setHoveredBanner(1)} // Jab mouse aaye
                  onMouseLeave={() => setHoveredBanner(null)}
                >
                  <div
                    className="collection-img bg-size"
                    style={{
                      backgroundImage: `url(${slide1?.image})`,
                      backgroundSize: 'contain',
                      backgroundRepeat: 'no-repeat',
                      backgroundColor: '#ffff',
                      backgroundPosition: 'center center',
                      display: 'block',
                    }}
                  >
                    <img
                      src={slide1?.image}
                      className="img-fluid bg-img  "
                      alt={slide1?.title}
                      style={{ display: 'none' }}
                    />
                  </div>
                  <div
                    className="collection-banner-contain text-center"
                    style={overlayStyle(hoveredBanner === 1)}
                  >
                    <div>
                      {/* <h3>get a discount</h3>
                      <h4>terry makeup</h4> */}
                      <h3
                        style={{
                          color: slide1?.title_color || '#000000',
                          fontSize: window.innerWidth ? '20px' : ' ',
                          margin: 0,
                        }}
                      >
                        {slide1?.title.split(' ').slice(0, 2).join(' ')}
                      </h3>
                      <h4
                        style={{
                          color: slide1?.title_color || '#000000',
                          fontSize: window.innerWidth ? '20px' : ' ',
                          margin: 0,
                        }}
                      >
                        {slide1?.title.split(' ').slice(2).join(' ')}
                      </h4>

                      <div className="shop">
                        <a href={slide1?.url} className="btn btn-solid btn-sm">
                          shop now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div
                  className="collection-banner-main p-left banner-13 banner-style1 collection-color2 border"
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                  }} // Position relative zaroori hai
                  onMouseEnter={() => setHoveredBanner(2)} // Jab mouse aaye
                  onMouseLeave={() => setHoveredBanner(null)}
                >
                  <div
                    className="collection-img bg-size"
                    style={{
                      backgroundImage: `url(${slide2?.image})`,
                      backgroundSize: 'contain',
                      backgroundRepeat: 'no-repeat',
                      backgroundColor: '#ffff',
                      backgroundPosition: 'center center',
                      display: 'block',
                    }}
                  >
                    <img
                      src={slide2?.image}
                      className="img-fluid bg-img  "
                      alt={slide2?.title}
                      style={{ display: 'none' }}
                    />
                  </div>
                  <div
                    className="collection-banner-contain text-center"
                    style={overlayStyle(hoveredBanner === 2)}
                  >
                    <div>
                      {/* <h3>best natural</h3>
                      <h4>body care</h4> */}
                      <h3
                        style={{
                          color: slide2?.title_color || '#000000',
                          margin: 0,
                        }}
                      >
                        {slide2?.title.split(' ').slice(0, 2).join(' ')}
                      </h3>
                      <h4
                        style={{
                          color: slide2?.title_color || '#000000',
                          margin: 0,
                        }}
                      >
                        {slide3?.title.split(' ').slice(2).join(' ')}
                      </h4>
                      <div className="shop">
                        <a href={slide2?.url} className="btn btn-solid btn-sm">
                          shop now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div
                  className="collection-banner-main p-left banner-13 banner-style1 collection-color3 border"
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                  }} // Position relative zaroori hai
                  onMouseEnter={() => setHoveredBanner(3)} // Jab mouse aaye
                  onMouseLeave={() => setHoveredBanner(null)}
                >
                  <div
                    className="collection-img bg-size"
                    style={{
                      backgroundImage: `url(${slide3?.image})`,
                      backgroundSize: 'contain',
                      backgroundRepeat: 'no-repeat',
                      backgroundColor: '#ffff',
                      backgroundPosition: 'center center',
                      display: 'block',
                    }}
                  >
                    <img
                      src={slide3?.image}
                      className="img-fluid bg-img  "
                      alt={slide3?.title}
                      style={{ display: 'none' }}
                    />
                  </div>
                  <div
                    className="collection-banner-contain text-center"
                    style={overlayStyle(hoveredBanner === 3)}
                  >
                    <div>
                      <h3
                        style={{
                          color: slide3?.title_color || '#000000',
                          margin: 0,
                        }}
                      >
                        {slide3?.title.split(' ').slice(0, 2).join(' ')}
                      </h3>
                      <h4
                        style={{
                          color: slide3?.title_color || '#000000',
                          margin: 0,
                        }}
                      >
                        {slide3?.title.split(' ').slice(2).join(' ')}
                      </h4>
                      <div className="shop">
                        <a href={slide3?.url} className="btn btn-solid btn-sm">
                          shop now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div
              className="collection-banner-main p-left p-top p-center banner-14 banner-style1 border"
              style={{
                position: 'relative',
                overflow: 'hidden',
              }} // Position relative zaroori hai
              onMouseEnter={() => setHoveredBanner(5)} // Jab mouse aaye
              onMouseLeave={() => setHoveredBanner(null)}
            >
              <div
                className="collection-img bg-size"
                style={{
                  backgroundImage: `url(${slide4?.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center center',
                  display: 'block',
                }}
              >
                <img
                  src={slide4?.image}
                  className="img-fluid bg-img  "
                  alt={slide3?.title}
                  style={{ display: 'none' }}
                />
              </div>
              <div
                className="collection-banner-contain  p-top text-center "
                style={overlayStyle(hoveredBanner === 5)}
              >
                <div>
                  <h3
                    style={{
                      color: slide4?.title_color || '#000000',
                      margin: 0,
                    }}
                  >
                    {slide4?.title.split(' ').slice(0, 2).join(' ')}
                  </h3>
                  <h4
                    style={{
                      color: slide4?.title_color || '#000000',
                      margin: 0,
                    }}
                  >
                    {slide4?.title.split(' ').slice(2).join(' ')}
                  </h4>

                  <div className="shop">
                    <a href={slide4?.url} className="btn btn-solid btn-sm">
                      shop now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Collection_Banner

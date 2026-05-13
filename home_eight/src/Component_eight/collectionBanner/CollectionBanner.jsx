import React, { useEffect, useState } from 'react'

const CollectionBanner = () => {
  const [slide1, setSlide1] = useState(null)
  const [slide2, setSlide2] = useState(null)
  const [slide3, setSlide3] = useState(null)
  const [slide4, setSlide4] = useState(null)
  const [slide5, setSlide5] = useState(null)

  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setSlide1(data.data[0])
        setSlide2(data.data[1])
        setSlide3(data.data[2])
        setSlide4(data.data[3])
        setSlide5(data.data[4])
      })
      .catch((err) => console.error(err))
  }, [])

  const renderTitle = (title) => {
    if (!title) return null

    const words = title.split(' ')
    const h3 = words.slice(0, 2).join(' ')
    const h4 = words.slice(2).join(' ')

    return (
      <div>
        {' '}
        {/* ✅ safe wrapper */}
        <h3
          style={{
            fontSize: window.innerWidth < 576 ? '30px' : ' ',
          }}
        >
          {h3}
        </h3>
        {h4 && (
          <h4
            style={{
              fontSize: window.innerWidth < 576 ? '30px' : ' ',
            }}
          >
            {h4}
          </h4>
        )}
      </div>
    )
  }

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
        <div className="row collection-p1">
          <div className="col-md-4 col-sm-12">
            <div className="row">
              {/* Slide 1 */}
              <div className="col-md-12">
                {slide1 ? (
                  <div
                    className="collection-banner-main banner-10 banner-style3 p-right text-center border"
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
                        src={slide1.image}
                        className="img-fluid bg-img"
                        alt={slide1.title}
                        style={{ display: 'none' }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain"
                      style={overlayStyle(hoveredBanner === 1)}
                    >
                      <div
                        style={{
                          color: slide1.title_color,
                          fontSize: window.innerWidth < 576 ? '20px' : ' ',
                        }}
                      >
                        {renderTitle(slide1?.title)}

                        <a href={slide1.url} className="btn btn-rounded btn-xs">
                          Shop Now
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p>Loading Banner 1...</p>
                )}
              </div>

              {/* Slide 2 */}
              <div className="col-md-12">
                {slide2 ? (
                  <div
                    className="collection-banner-main banner-10 banner-style3 p-right text-center border"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(2)} // Jab mouse aaye
                    onMouseLeave={() => setHoveredBanner(null)}
                  >
                    <div
                      className="collection-img bg-size "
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
                        className="img-fluid bg-img"
                        alt={slide2.title}
                        style={{ display: 'none' }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain"
                      style={overlayStyle(hoveredBanner === 2)}
                    >
                      <div style={{ color: slide2.title_color }}>
                        {renderTitle(slide2?.title)}

                        <a href={slide2.url} className="btn btn-rounded btn-xs">
                          Shop Now
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p>Loading Banner 2...</p>
                )}
              </div>
            </div>
          </div>

          {/* Slide 3 */}
          <div
            className="col-md-4 "
            style={{
              position: 'relative',
              overflow: 'hidden',
            }} // Position relative zaroori hai
            onMouseEnter={() => setHoveredBanner(3)} // Jab mouse aaye
            onMouseLeave={() => setHoveredBanner(null)}
          >
            {slide3 ? (
              <div className="collection-banner-main banner-11 banner-style3 p-right p-top text-center border">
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
                    className="img-fluid bg-img"
                    alt={slide3?.title}
                    style={{ display: 'none' }}
                  />
                </div>
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === 3)}
                >
                  <div style={{ color: slide1.title_color }}>
                    {renderTitle(slide3?.title)}

                    <a href={slide3.url} className="btn btn-rounded btn-xs">
                      Shop Now
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <p>Loading Banner 3...</p>
            )}
          </div>

          {/* Slide 4 */}
          <div
            className="col-md-4 col-sm-12 "
            style={{
              position: 'relative',
              overflow: 'hidden',
            }} // Position relative zaroori hai
            onMouseEnter={() => setHoveredBanner(4)} // Jab mouse aaye
            onMouseLeave={() => setHoveredBanner(null)}
          >
            <div className="row">
              <div className="col-md-12">
                {slide4 ? (
                  <div className="collection-banner-main banner-10 banner-style3 p-right text-center border">
                    <div
                      className="collection-img bg-size"
                      style={{
                        backgroundImage: `url(${slide4?.image})`,
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundColor: '#ffff',
                        backgroundPosition: 'center center',
                        display: 'block',
                      }}
                    >
                      <img
                        src={slide4?.image}
                        className="img-fluid bg-img"
                        alt={slide4?.title}
                        style={{ display: 'none' }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain"
                      style={overlayStyle(hoveredBanner === 4)}
                    >
                      <div style={{ color: slide1.title_color }}>
                        {renderTitle(slide4?.title)}

                        <a href={slide4.url} className="btn btn-rounded btn-xs">
                          Shop Now
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p>Loading Banner 4...</p>
                )}
              </div>

              {/* Slide 5 */}
              <div className="col-md-12">
                {slide5 ? (
                  <div
                    className="collection-banner-main banner-10 banner-style3 p-right text-center border"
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
                        backgroundImage: `url(${slide5?.image})`,
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundColor: '#ffff',
                        backgroundPosition: 'center center',
                        display: 'block',
                      }}
                    >
                      <img
                        src={slide5?.image}
                        className="img-fluid bg-img"
                        alt={slide5.title}
                        style={{ display: 'none' }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain"
                      style={overlayStyle(hoveredBanner === 5)}
                    >
                      <div style={{ color: slide1.title_color }}>
                        {renderTitle(slide5?.title)}

                        <a href={slide5.url} className="btn btn-rounded btn-xs">
                          Shop Now
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p>Loading Banner 5...</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CollectionBanner

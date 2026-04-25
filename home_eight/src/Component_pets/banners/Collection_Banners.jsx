import React, { useEffect, useState } from 'react'

const Collection_Banners = () => {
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

  const renderTitle = (title) => {
    if (!title) return null

    const words = title.split(' ')
    const h3 = words.slice(0, 3).join(' ')
    const h4 = words.slice(2).join(' ')

    return (
      <>
        <h3
          style={{
            fontWeight: '700',
            fontFamily: '"Chau Philomene One", sans-serif',
          }}
        >
          {h3}
        </h3>
        <h4
          style={{
            fontWeight: '700',
            fontFamily: '"Chau Philomene One", sans-serif',
          }}
        >
          {h4}
        </h4>
      </>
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
    <section className="collection-banner b-g-white section-py-space ">
      <div className="custom-container">
        <div className="row collection-p3">
          <div className="col-md-4">
            <div className="row">
              <div className="col-md-12">
                {slide1 ? (
                  <div
                    className="collection-banner-main banner-style6 collection-color6 p-center p-top text-center  banner-14 border"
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
                        backgroundPosition: 'center center',
                        display: 'block',
                      }}
                    >
                      <img
                        src={slide1.image}
                        className="img-fluid bg-img  "
                        alt={slide1.title}
                        style={{ display: 'none' }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain "
                      style={overlayStyle(hoveredBanner === 1)}
                    >
                      <div
                        style={{
                          color: slide3?.title_color,
                        }}
                      >
                        {renderTitle(slide1?.title)}

                        <a
                          href={slide1?.url}
                          className="btn btn-rounded btn-sm"
                        >
                          shop now
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p>Loading Banner 1...</p>
                )}
              </div>
            </div>
          </div>
          <div className="col-md-8">
            <div className="row">
              {slide2 ? (
                <div className="col-md-6">
                  <div
                    className="collection-banner-main banner-style6 collection-color7 p-left text-center banner-13 border"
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
                        backgroundSize: 'cover',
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
                      className="collection-banner-contain "
                      style={overlayStyle(hoveredBanner === 2)}
                    >
                      <div style={{ color: slide4?.title_color }}>
                        {renderTitle(slide2?.title)}

                        <a
                          href={slide2?.url}
                          className="btn btn-rounded btn-sm"
                        >
                          shop now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p>Loading Banner2 ...</p>
              )}

              {slide3 ? (
                <div className="col-md-6">
                  <div
                    className="collection-banner-main banner-style6 collection-color8 p-left text-center banner-13 border"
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
                        backgroundSize: 'cover',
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
                      className="collection-banner-contain"
                      style={overlayStyle(hoveredBanner === 3)}
                    >
                      <div style={{ color: slide3?.title_color }}>
                        {renderTitle(slide3?.title)}

                        <a
                          href={slide3?.url}
                          className="btn btn-rounded btn-sm"
                        >
                          shop now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p>Loading banner 3...</p>
              )}

              {slide4 ? (
                <div className="col-md-12">
                  <div
                    className="collection-banner-main banner-style6 bg-color0  p-left text-center banner-13 border"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(4)} // Jab mouse aaye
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
                        alt={slide4?.title}
                        style={{ display: 'none' }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain "
                      style={overlayStyle(hoveredBanner === 4)}
                    >
                      <div style={{ color: slide4?.title_color }}>
                        {renderTitle(slide4?.title)}

                        <a
                          href={slide4?.url}
                          className="btn btn-rounded btn-sm"
                        >
                          shop now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p> Loading banner4...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Collection_Banners

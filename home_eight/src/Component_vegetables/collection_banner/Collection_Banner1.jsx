import React, { useEffect, useState } from 'react'

const Collection_Banner1 = () => {
  const [banners, setBanners] = useState([])
  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setBanners(data.data.slice(4, 10))
      })
      .catch((err) => console.error('Error fetching banners : ', err))
  }, [])

  const banner1 = banners[0]
  const banner2 = banners[1]
  const banner3 = banners[2]
  const banner4 = banners[3]
  const banner5 = banners[4]
  const banner6 = banners[5]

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
    <section className="masonory-banner o-hidden">
      <div className="container-fluid">
        <div className="row masonary-banner-block1 gutter-15">
          <div className="col-xl-6 col-lg-12 ">
            <div className="row">
              <div className="col-sm-6">
                <div className="row masonary-banner-block">
                  {banner1 && (
                    <div
                      className="col-md-12"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                      }} // Position relative zaroori hai
                      onMouseEnter={() => setHoveredBanner(1)} // Jab mouse aaye
                      onMouseLeave={() => setHoveredBanner(null)}
                    >
                      <div className="masonary-banner-main border">
                        <div
                          className="masonory-banner-img bg-size"
                          style={{
                            backgroundImage: `url(${banner1.image})`,
                            backgroundSize: 'contain',
                            backgroundColor: '#ffff',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'center center',
                            display: 'block',
                          }}
                        >
                          <img
                            src={banner1.image}
                            className="img-fluid bg-img"
                            alt={banner1.title}
                            style={{ display: 'none' }}
                          />
                        </div>
                        <div
                          className="masonary-banner-contant p-center"
                          style={overlayStyle(hoveredBanner === 1)}
                        >
                          <div>
                            <h5
                              style={{
                                color: banner4.title_color,
                                fontSize: window.innerWidth ? '20px' : ' ',
                              }}
                            >
                              {banner1.title.split(' ').slice(0, 2).join(' ')}
                            </h5>
                            <a
                              href={banner1.url}
                              className="btn-rounded"
                              style={{
                                fontSize: window.innerWidth ? '20px' : ' ',
                              }}
                            >
                              shop now
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {banner2 && (
                    <div
                      className="col-md-12"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                      }} // Position relative zaroori hai
                      onMouseEnter={() => setHoveredBanner(3)} // Jab mouse aaye
                      onMouseLeave={() => setHoveredBanner(null)}
                    >
                      <div className="masonary-banner-main border">
                        <div
                          className="masonory-banner-img bg-size"
                          style={{
                            backgroundImage: `url(${banner2.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center center',
                            display: 'block',
                          }}
                        >
                          <img
                            src={banner2.image}
                            className="img-fluid bg-img"
                            alt={banner2.title}
                            style={{ display: 'none' }}
                          />
                        </div>
                        <div
                          className="masonary-banner-contant p-center"
                          style={overlayStyle(hoveredBanner === 3)}
                        >
                          <div>
                            <h5
                              style={{
                                color: banner4.title_color,
                                fontSize: window.innerWidth ? '20px' : ' ',
                              }}
                            >
                              {banner2.title.split(' ').slice(0, 1).join(' ')}
                            </h5>
                            <a
                              href={banner2.url}
                              className="btn-rounded"
                              style={{
                                fontSize: window.innerWidth ? '20px' : ' ',
                              }}
                            >
                              shop now
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {banner3 && (
                <div
                  className="col-sm-6 ps-3"
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                  }} // Position relative zaroori hai
                  onMouseEnter={() => setHoveredBanner(2)} // Jab mouse aaye
                  onMouseLeave={() => setHoveredBanner(null)}
                >
                  <div className="masonary-banner-main border">
                    <div
                      className="masonory-banner-img masonory-img1 bg-size"
                      style={{
                        backgroundImage: `url(${banner3.image})`,
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundColor: '#ffff',
                        backgroundPosition: 'center center',
                        display: 'block',
                      }}
                    >
                      <img
                        src={banner3.image}
                        className="img-fluid bg-img"
                        alt={banner3.title}
                        style={{ display: 'none' }}
                      />
                    </div>
                    <div
                      className="masonary-banner-contant p-center"
                      style={overlayStyle(hoveredBanner === 2)}
                    >
                      <div>
                        <div>
                          <h5
                            style={{
                              color: banner4.title_color,
                              fontSize: window.innerWidth ? '20px' : ' ',
                            }}
                          >
                            {banner3.title}
                          </h5>
                          <a
                            href={banner3.url}
                            className="btn-rounded"
                            style={{
                              fontSize: window.innerWidth ? '20px' : ' ',
                            }}
                          >
                            shop now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="col-xl-6 col-lg-12 ">
            <div className="row masonary-banner-block masonary-inner1">
              <div className="col-md-12">
                <div className="row masonary-banner-block2">
                  {banner4 && (
                    <div
                      className="col-sm-6 pr-0"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                      }} // Position relative zaroori hai
                      onMouseEnter={() => setHoveredBanner(4)} // Jab mouse aaye
                      onMouseLeave={() => setHoveredBanner(null)}
                    >
                      <div className="masonary-banner-main  border">
                        <div
                          className="masonory-banner-img bg-size"
                          style={{
                            backgroundImage: `url(${banner4.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center center',
                            display: 'block',
                          }}
                        >
                          <img
                            src={banner4.image}
                            className="img-fluid bg-img"
                            alt={banner4.title}
                            style={{ display: 'none' }}
                          />
                        </div>
                        <div
                          className="masonary-banner-contant p-center"
                          style={overlayStyle(hoveredBanner === 4)}
                        >
                          <div>
                            <h5
                              style={{
                                color: banner4.title_color,
                                fontSize: window.innerWidth ? '20px' : ' ',
                              }}
                            >
                              {banner4.title.split(' ').slice(0, 1).join(' ')}
                            </h5>
                            <a
                              href={banner4.url}
                              className="btn-rounded"
                              style={{
                                fontSize: window.innerWidth ? '20px' : ' ',
                              }}
                            >
                              shop now
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {banner5 && (
                    <div
                      className="col-sm-6"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                      }} // Position relative zaroori hai
                      onMouseEnter={() => setHoveredBanner(5)} // Jab mouse aaye
                      onMouseLeave={() => setHoveredBanner(null)}
                    >
                      <div className="masonary-banner-main border">
                        <div
                          className="masonory-banner-img bg-size"
                          style={{
                            backgroundImage: `url(${banner5.image})`,
                            backgroundSize: 'contain',
                            backgroundRepeat: 'no-repeat',
                            backgroundColor: '#ffff',
                            backgroundPosition: 'center center',
                            display: 'block',
                          }}
                        >
                          <img
                            src={banner5.image}
                            className="img-fluid bg-img"
                            alt={banner5.title}
                            style={{ display: 'none' }}
                          />
                        </div>
                        <div
                          className="masonary-banner-contant p-center"
                          style={overlayStyle(hoveredBanner === 5)}
                        >
                          <div>
                            <h5
                              style={{
                                color: banner4.title_color,
                                fontSize: window.innerWidth ? '20px' : ' ',
                              }}
                            >
                              {banner5.title.split(' ').slice(0, 2).join(' ')}
                            </h5>
                            <a
                              href={banner5.url}
                              className="btn-rounded"
                              style={{
                                fontSize: window.innerWidth ? '20px' : ' ',
                              }}
                            >
                              shop now
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {banner6 && (
                <div className="col-md-12 pr-0">
                  <div
                    className="masonary-banner-main border"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(6)} // Jab mouse aaye
                    onMouseLeave={() => setHoveredBanner(null)}
                  >
                    <div
                      className="masonory-banner-img bg-size"
                      style={{
                        backgroundImage: `url(${banner6.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center center',
                        display: 'block',
                      }}
                    >
                      <img
                        src={banner6.image}
                        alt={banner6.title}
                        className="img-fluid bg-img"
                        style={{ display: 'none' }}
                      />
                    </div>
                    <div
                      className="masonary-banner-contant p-right"
                      style={overlayStyle(hoveredBanner === 6)}
                    >
                      <div className="masonary-banner-subcontant">
                        <div>
                          {/* <h2>
                            {banner6.title.split(' ').slice(0, 3).join(' ')}
                          </h2> */}
                          <h5
                            style={{
                              color: banner4.title_color,
                              fontSize: window.innerWidth ? '20px' : ' ',
                            }}
                          >
                            {banner6.title.split(' ').slice(0, 3).join(' ')}
                          </h5>
                          <a
                            href={banner6.url}
                            className="btn-rounded"
                            style={{
                              fontSize: window.innerWidth ? '20px' : ' ',
                            }}
                          >
                            shop now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Collection_Banner1

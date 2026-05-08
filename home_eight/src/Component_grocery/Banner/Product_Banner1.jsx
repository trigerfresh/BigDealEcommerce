import React, { useEffect, useState } from 'react'

const Product_Banner1 = () => {
  const [banners, setBanners] = useState([])
  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setBanners(data.data.slice(5, 11))
      })
      .catch((err) => console.error('Error fetching banners:', err))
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
    <section className="masonory-banner section-py-space b-g-white">
      <div className="container-fluid">
        <div className="row masonory-p1">
          {/* Banner 1 */}
          {banner1 && (
            <div className="col-xl-3 col-sm-6">
              <div
                className="masonary-banner-main border"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                }} // Position relative zaroori hai
                onMouseEnter={() => setHoveredBanner(1)} // Jab mouse aaye
                onMouseLeave={() => setHoveredBanner(null)}
              >
                <div
                  className="masonory-banner-img masonory-img1 bg-size"
                  style={{
                    backgroundImage: `url(${banner1.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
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
                  className="masonary-banner-contant p-center p-top"
                  style={overlayStyle(hoveredBanner === 1)}
                >
                  <div className="masonary-banner-subcontant">
                    <div>
                      <h5
                        style={{
                          color: banner1.title_color,
                          backgroundColor: '#000',
                        }}
                      >
                        {banner1.title}
                      </h5>
                      <a href={banner1.url} className="btn-rounded btn-md">
                        shop now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Banner 2 + 3 */}
          <div className="col-xl-3 col-sm-6">
            <div className="row">
              {banner2 && (
                <div
                  className="col-md-12 "
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                  }} // Position relative zaroori hai
                  onMouseEnter={() => setHoveredBanner(2)} // Jab mouse aaye
                  onMouseLeave={() => setHoveredBanner(null)}
                >
                  <div className="masonary-banner-main border">
                    <div
                      className="masonory-banner-img bg-size"
                      style={{
                        backgroundImage: `url(${banner2.image})`,
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundColor: '#ffff',
                        backgroundPosition: 'center',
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
                      style={overlayStyle(hoveredBanner === 2)}
                    >
                      <div>
                        <h5 style={{ color: banner2.title_color }}>
                          {banner2.title}
                        </h5>
                        <a href={banner2.url} className="btn-rounded btn-md">
                          shop now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {banner3 && (
                <div className="col-md-12">
                  <div
                    className="masonary-banner-main"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(3)} // Jab mouse aaye
                    onMouseLeave={() => setHoveredBanner(null)}
                  >
                    <div
                      className="masonory-banner-img bg-size"
                      style={{
                        backgroundImage: `url(${banner3.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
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
                      style={overlayStyle(hoveredBanner === 3)}
                    >
                      <div>
                        <h5 style={{ color: banner3.title_color }}>
                          {banner3.title}
                        </h5>
                        <a href={banner3.url} className="btn-rounded btn-md">
                          shop now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Banner 4 */}
          {banner4 && (
            <div
              className="col-xl-6 col-sm-12"
              style={{
                position: 'relative',
                overflow: 'hidden',
              }} // Position relative zaroori hai
              onMouseEnter={() => setHoveredBanner(4)} // Jab mouse aaye
              onMouseLeave={() => setHoveredBanner(null)}
            >
              <div className="row">
                <div className="col-12">
                  <div className="masonary-banner-main banner-style1">
                    <div
                      className="masonory-banner-img bg-size border"
                      style={{
                        backgroundImage: `url(${banner4.image})`,
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundColor: '#ffff',
                        backgroundPosition: 'center',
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
                      className="masonary-banner-contant p-right py-center"
                      style={overlayStyle(hoveredBanner === 4)}
                    >
                      <div className="masonary-banner-subcontant">
                        <div>
                          <h2
                            style={{
                              color: banner1.title_color,
                              backgroundColor: '#000',
                            }}
                          >
                            {banner4.title}
                          </h2>
                          <a href={banner4.url} className="btn-rounded btn-md">
                            shop now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Banner 5 */}
                {banner5 && (
                  <div className="col-sm-6">
                    <div
                      className="masonary-banner-main border"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                      }} // Position relative zaroori hai
                      onMouseEnter={() => setHoveredBanner(5)} // Jab mouse aaye
                      onMouseLeave={() => setHoveredBanner(null)}
                    >
                      <div
                        className="masonory-banner-img bg-size"
                        style={{
                          backgroundImage: `url(${banner5.image})`,
                          backgroundSize: 'contain',
                          backgroundRepeat: 'no-repeat',
                          backgroundColor: '#ffff',
                          backgroundPosition: 'center',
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
                              color: banner1.title_color,
                              backgroundColor: '#000',
                            }}
                          >
                            {banner5.title}
                          </h5>
                          <a href={banner5.url} className="btn-rounded btn-md">
                            shop now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Banner 6 */}
                {banner5 && (
                  <div className="col-sm-6">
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
                          backgroundSize: 'contain',
                          backgroundRepeat: 'no-repeat',
                          backgroundColor: '#ffff',
                          backgroundPosition: 'center',
                        }}
                      >
                        <img
                          src={banner6.image}
                          className="img-fluid bg-img"
                          alt={banner6.title}
                          style={{ display: 'none' }}
                        />
                      </div>

                      <div
                        className="masonary-banner-contant p-center"
                        style={overlayStyle(hoveredBanner === 6)}
                      >
                        <div>
                          <h5
                            style={{
                              color: banner1.title_color,
                              backgroundColor: '#000',
                            }}
                          >
                            {banner6.title}
                          </h5>
                          <a href={banner6.url} className="btn-rounded btn-md">
                            shop now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Product_Banner1

import React, { useEffect, useState } from 'react'

const CollectionBanner = () => {
  const [banners, setBanners] = useState([])
  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        const bannerData = data?.data || data?.banners || []

        setBanners(bannerData.slice(6, 10))
      })
      .catch((err) => console.error('Error fetching banners : ', err))
  }, [])

  const banner1 = banners[0]
  const banner2 = banners[1]
  const banner3 = banners[2]
  const banner4 = banners[3]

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
    <>
      <section className="collection-banner section-py-space b-g-white">
        <div className="container-fluid">
          <div className="row collection-p4">
            {banner1 && (
              <div
                className="col-md-4"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                }} // Position relative zaroori hai
                onMouseEnter={() => setHoveredBanner(1)} // Jab mouse aaye
                onMouseLeave={() => setHoveredBanner(null)}
              >
                <div className="collection-banner-main p-center text-center p-top banner-16 banner-style7">
                  <div
                    className="collection-img bg-size border"
                    style={{
                      backgroundImage: `url(${banner1.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center center',
                      display: 'block',
                    }}
                  >
                    <img
                      src={banner1.image}
                      className="img-fluid bg-img  "
                      alt={banner1.image}
                      style={{ display: 'none' }}
                    />
                  </div>
                  <div
                    className="collection-banner-contain "
                    style={overlayStyle(hoveredBanner === 1)}
                  >
                    <div>
                      <h3
                        style={{
                          color: banner1.title_color,
                          letterSpacing: '1px',
                          fontWeight: 900,
                          fontFamily: '"Days One", sans-serif',
                          textTransform: 'capitalize',
                          marginBottom: '11px',
                          fontSize: window.innerWidth < 992 ? '30px' : '',
                        }}
                      >
                        {banner1.title.split(' ').slice(0, 2).join(' ')}
                      </h3>
                      <h4
                        style={{
                          color: banner1.title_color,
                          fontSize: window.innerWidth < 992 ? '30px' : '',
                        }}
                      >
                        {banner1.title.split(' ').slice(2).join(' ')}
                      </h4>
                      <a href={banner1.url} className="btn btn-rounded btn-xs">
                        {' '}
                        Shop Now{' '}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Banner 2 */}

            <div className="col-md-4">
              <div className="row">
                {banner2 && (
                  <div
                    className="col-12"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(2)} // Jab mouse aaye
                    onMouseLeave={() => setHoveredBanner(null)}
                  >
                    <div className="collection-banner-main p-left text-center banner-13 banner-style7">
                      <div
                        className="collection-img bg-size border"
                        style={{
                          backgroundImage: `url(${banner2.image})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center center',
                          display: 'block',
                        }}
                      >
                        <img
                          src={banner2.image}
                          className="img-fluid bg-img  "
                          alt={banner2.image}
                          style={{ display: 'none' }}
                        />
                      </div>
                      <div
                        className="collection-banner-contain "
                        style={overlayStyle(hoveredBanner === 2)}
                      >
                        <div>
                          <h3
                            style={{
                              color: banner1.title_color,
                              letterSpacing: '1px',
                              fontWeight: 900,
                              fontFamily: '"Days One", sans-serif',
                              textTransform: 'capitalize',
                              marginBottom: '11px',
                              fontSize: window.innerWidth < 992 ? '30px' : '',
                            }}
                          >
                            {banner2.title.split(' ').slice(0, 2).join(' ')}
                          </h3>
                          <h4
                            style={{
                              color: banner1.title_color,
                              fontSize: window.innerWidth < 992 ? '30px' : '',
                            }}
                          >
                            {banner2.title.split(' ').slice(2).join(' ')}
                          </h4>
                          <a
                            href={banner2.url}
                            className="btn btn-rounded btn-xs"
                          >
                            {' '}
                            Shop Now{' '}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {banner3 && (
                  <div className="col-12">
                    <div
                      className="collection-banner-main p-left text-center banner-13 banner-style7"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                      }} // Position relative zaroori hai
                      onMouseEnter={() => setHoveredBanner(3)} // Jab mouse aaye
                      onMouseLeave={() => setHoveredBanner(null)}
                    >
                      <div
                        className="collection-img bg-size border"
                        style={{
                          backgroundImage: `url(${banner3.image})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center center',
                          display: 'block',
                        }}
                      >
                        <img
                          src={banner3.image}
                          className="img-fluid bg-img  "
                          alt={banner3.image}
                          style={{ display: 'none' }}
                        />
                      </div>
                      <div
                        className="collection-banner-contain "
                        style={overlayStyle(hoveredBanner === 3)}
                      >
                        <div>
                          <h3
                            style={{
                              color: banner1.title_color,
                              letterSpacing: '1px',
                              fontWeight: 900,
                              fontFamily: '"Days One", sans-serif',
                              textTransform: 'capitalize',
                              marginBottom: '11px',
                              fontSize: window.innerWidth < 992 ? '30px' : '',
                            }}
                          >
                            {banner3.title.split(' ').slice(0, 2).join(' ')}
                          </h3>
                          <h4
                            style={{
                              color: banner1.title_color,
                              fontSize: window.innerWidth < 992 ? '30px' : '',
                            }}
                          >
                            {banner3.title.split(' ').slice(2).join(' ')}
                          </h4>
                          <a
                            href={banner3.url}
                            className="btn btn-rounded btn-xs"
                          >
                            {' '}
                            Shop Now{' '}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {banner4 && (
              <div className="col-md-4">
                <div
                  className="collection-banner-main p-center p-top text-center banner-16 banner-style7"
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                  }} // Position relative zaroori hai
                  onMouseEnter={() => setHoveredBanner(4)} // Jab mouse aaye
                  onMouseLeave={() => setHoveredBanner(null)}
                >
                  <div
                    className="collection-img bg-size border"
                    style={{
                      backgroundImage: `url(${banner4.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center center',
                      display: 'block',
                    }}
                  >
                    <img
                      src={banner4.image}
                      className="img-fluid bg-img  "
                      alt="banner"
                      style={{ display: 'none' }}
                    />
                  </div>
                  <div
                    className="collection-banner-contain "
                    style={overlayStyle(hoveredBanner === 4)}
                  >
                    <div>
                      <h3
                        style={{
                          color: banner4.title_color,
                          letterSpacing: '1px',
                          fontWeight: 900,
                          fontFamily: '"Days One", sans-serif',
                          textTransform: 'capitalize',
                          marginBottom: '11px',
                          fontSize: window.innerWidth < 992 ? '30px' : '',
                        }}
                      >
                        {banner4.title}
                      </h3>
                      <h4
                        style={{
                          color: banner1.title_color,
                          fontSize: window.innerWidth < 992 ? '30px' : '',
                        }}
                      >
                        {banner4.title.split(' ').slice(2).join(' ')}
                      </h4>
                      <a href={banner4.url} className="btn btn-rounded btn-xs">
                        {' '}
                        Shop Now{' '}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default CollectionBanner

import React, { useEffect, useState } from 'react'

const Product_Banner = () => {
  const [banners, setBanners] = useState([])
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const [hoveredIndexes, setHoveredIndexes] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setBanners(data.data.slice(0, 5)) // first 5 banners
      })
      .catch((err) => console.error('Error fetching banners:', err))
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
        <div className="row collection-p5">
          {/* FIRST TWO LARGE BANNERS */}
          {banners.length >= 2 && (
            <div className="col-12">
              <div className="row">
                {banners.slice(0, 2).map((banner, index) => (
                  <div
                    className="col-md-6"
                    key={index}
                    style={{ position: 'relative' }}
                  >
                    <div
                      className="collection-banner-main p-left banner-13 banner-style8 text-center border"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                      // Pass the unique index here
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <div
                        className="collection-img bg-size"
                        style={{
                          backgroundImage: `url(${banner.image})`,
                          backgroundSize: 'contain',
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'center center',
                          display: 'block',
                        }}
                      >
                        <img
                          src={banner.image}
                          className="img-fluid bg-img"
                          alt={banner.title}
                          style={{ display: 'none' }}
                        />
                      </div>

                      <div
                        className="collection-banner-contain"
                        style={overlayStyle(hoveredIndex === index)}
                      >
                        <div>
                          <h3
                            style={{
                              color: banner.title_color,
                              fontSize: window.innerWidth ? '20px' : ' ',
                            }}
                          >
                            {banner.title}
                          </h3>
                          {/* <h4>special offer</h4> */}
                          <a
                            href={banner.url}
                            className="btn btn-rounded btn-xs"
                          >
                            shop now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NEXT THREE SMALL BANNERS */}
          {banners.length >= 5 && (
            <div className="col-12">
              <div className="row">
                {banners.slice(2, 5).map((banner, index) => (
                  <div
                    className="col-md-4"
                    key={index}
                    style={{ position: 'relative' }}
                  >
                    <div
                      className="collection-banner-main p-left banner-13 banner-style8 text-center border"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                      // Pass the unique index here
                      onMouseEnter={() => setHoveredIndexes(index)}
                      onMouseLeave={() => setHoveredIndexes(null)}
                    >
                      <div
                        className="collection-img bg-size"
                        style={{
                          backgroundImage: `url(${banner.image})`,
                          backgroundSize: 'contain',
                          backgroundRepeat: 'no-repeat',
                          backgroundColor: '#ffff',
                          backgroundPosition: 'center center',
                          display: 'block',
                        }}
                      >
                        <img
                          src={banner.image}
                          className="img-fluid bg-img"
                          alt={banner.title}
                          style={{ display: 'none' }}
                        />
                      </div>

                      <div
                        className="collection-banner-contain"
                        style={overlayStyle(hoveredIndexes === index)}
                      >
                        <div>
                          <h3
                            style={{
                              color: banner.title_color,
                              fontSize: window.innerWidth ? '20px' : ' ',
                            }}
                          >
                            {banner.title}
                          </h3>
                          {/* <h4>best offer</h4> */}
                          <a
                            href={banner.url}
                            className="btn btn-rounded btn-xs"
                          >
                            shop now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Product_Banner

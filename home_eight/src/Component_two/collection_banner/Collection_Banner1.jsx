import React, { useEffect, useState } from 'react'

const Collection_Banner1 = () => {
  const [banners, seBanners] = useState([])
  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        seBanners(data.data.slice(5, 8))
      })
      .catch((err) => console.error('Error fetching banners: ', err))
  }, [])

  const banner1 = banners[0]
  const banner2 = banners[1]
  const banner3 = banners[2]

  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100',
    height: '100',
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
    <section className="collection-banner section-pt-space">
      <div className="container-fluid">
        <div className="row collection2">
          {banner1 && (
            <div
              className="col-md-4"
              style={{
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={() => setHoveredBanner(1)} // Jab mouse aaye
              onMouseLeave={() => setHoveredBanner(null)}
            >
              <div className="collection-banner-main p-left border">
                <div
                  className="collection-img bg-size"
                  style={{
                    backgroundImage: `url(${banner1.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    display: 'block',
                  }}
                >
                  <img
                    src={banner1.image}
                    className="img-fluid bg-img "
                    alt={banner1.title}
                    style={{ display: 'none' }}
                  />
                </div>
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === 1)}
                >
                  <div>
                    <h3
                      style={{
                        color: banner1.title_color,
                        fontSize: window.innerWidth < 576 ? '30px' : ' ',
                      }}
                    >
                      {banner1.title.split(' ').slice(0, 1).join(' ')}
                    </h3>
                    <h4
                      style={{
                        color: banner1.title_color,
                        fontSize: window.innerWidth < 576 ? '30px' : ' ',
                      }}
                    >
                      {banner1.title.split(' ').slice(1, 3).join(' ')}
                    </h4>
                    <div
                      className="shop"
                      style={{
                        fontSize: window.innerWidth < 576 ? '20px' : ' ',
                      }}
                    >
                      <a href={banner1.url}>
                        shop now
                        <i className="fa fa-arrow-circle-right"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {banner2 && (
            <div
              className="col-md-4 "
              onMouseEnter={() => setHoveredBanner(2)} // Jab mouse aaye
              onMouseLeave={() => setHoveredBanner(null)}
            >
              <div className="collection-banner-main p-left border">
                <div
                  className="collection-img bg-size"
                  style={{
                    backgroundImage: `url(${banner2.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    display: 'block',
                  }}
                >
                  <img
                    src={banner2.image}
                    className="img-fluid bg-img "
                    alt={banner2.title}
                    style={{ display: 'none' }}
                  />
                </div>
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === 2)}
                >
                  <div>
                    <h3
                      style={{
                        color: banner1.title_color,
                        fontSize: window.innerWidth < 576 ? '30px' : ' ',
                      }}
                    >
                      {banner2.title.split(' ').slice(0, 1).join(' ')}
                    </h3>
                    <h4
                      style={{
                        color: banner1.title_color,
                        fontSize: window.innerWidth < 576 ? '30px' : ' ',
                      }}
                    >
                      {banner2.title.split(' ').slice(1, 2).join(' ')}
                    </h4>
                    <div
                      className="shop"
                      style={{
                        fontSize: window.innerWidth < 576 ? '20px' : ' ',
                      }}
                    >
                      <a href={banner2.url}>
                        shop now
                        <i className="fa fa-arrow-circle-right"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {banner3 && (
            <div
              className="col-md-4"
              style={{
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={() => setHoveredBanner(3)}
              onMouseLeave={() => setHoveredBanner(null)}
            >
              <div className="collection-banner-main p-left border">
                <div
                  className="collection-img bg-size"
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
                    alt={banner3.title}
                    style={{ display: 'none' }}
                  />
                </div>
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === 3)}
                >
                  <div>
                    <h3
                      style={{
                        color: banner3.title_color,
                        fontSize: window.innerWidth < 576 ? '30px' : ' ',
                      }}
                    >
                      {banner3.title.split(' ').slice(0, 1).join(' ')}
                    </h3>
                    <h4
                      style={{
                        color: banner3.title_color,
                        fontSize: window.innerWidth < 576 ? '30px' : ' ',
                      }}
                    >
                      {banner3.title.split(' ').slice(1, 3).join(' ')}
                    </h4>
                    <div
                      className="shop"
                      style={{
                        fontSize: window.innerWidth < 576 ? '20px' : ' ',
                      }}
                    >
                      <a href={banner3.url}>
                        shop now
                        <i className="fa fa-arrow-circle-right"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Collection_Banner1

import React, { useEffect, useState } from 'react'

const CollectionBanner = () => {
  const [banners, setBanners] = useState([])
  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setBanners(data.data.slice(0, 2))
      })
      .catch((err) => console.error('Error fetching banners : ', err))
  }, [])

  const banner1 = banners[0]
  const banner2 = banners[1]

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
  })

  return (
    <section className="collection-banner m-1">
      <div className="custom-container">
        <div className="row layout-4-collection">
          {banner1 && (
            <div
              className="col-md-4 "
              style={{
                overflow: 'hidden',
                position: 'relative',
              }}
              onMouseEnter={() => setHoveredBanner(1)}
              onMouseLeave={() => setHoveredBanner(null)}
            >
              <div
                className="collection-banner-main p-left  height-equal"
                style={{
                  minHeight: window.innerWidth < 576 ? '130px' : '200px',
                  paddingBottom: window.innerWidth < 576 ? '20px' : ' ',
                }}
              >
                <div
                  className="collection-img bg-size"
                  style={{
                    backgroundImage: `url(${banner1.image})`,
                    backgroundSize: 'contain',
                    backgroundPosition: 'center center',
                    display: 'block',
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  {' '}
                  <img
                    src={banner1.image}
                    className="img-fluid bg-img  "
                    alt="banner"
                    style={{ display: 'none' }}
                  />{' '}
                </div>
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === 1)}
                >
                  <div>
                    <h3
                      style={{
                        color: banner1.title_color,
                        fontFamily: "'PT Sans', sans-serif",
                      }}
                    >
                      {banner1.title.split(' ').slice(0, 2).join(' ')}
                    </h3>
                    <h4
                      style={{
                        color: banner1.title_color,
                        fontFamily: "'PT Sans', sans-serif",
                      }}
                    >
                      {banner1.title.split(' ').slice(2).join(' ')}
                    </h4>
                    <div className="shop">
                      {' '}
                      <a href={banner1.url}>
                        shop now
                        <i className="fa fa-arrow-circle-right"></i>
                      </a>{' '}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {banner2 && (
            <div
              className="col-md-4  border"
              style={{
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={() => setHoveredBanner(2)}
              onMouseLeave={() => setHoveredBanner(null)}
            >
              <div
                className="collection-banner-main p-left  height-equal"
                style={{ minHeight: '200px' }}
              >
                <div
                  className="collection-img  bg-size"
                  style={{
                    backgroundImage: `url(${banner2.image})`,
                    backgroundSize: 'contain',
                    backgroundPosition: 'center center',
                    display: 'block',
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: '#FFFFFF',
                    height: window.innerWidth < 576 ? '180px' : '',
                  }}
                >
                  {' '}
                  <img
                    src={banner2.image}
                    className="img-fluid bg-img  "
                    alt="banner"
                    style={{ display: 'none' }}
                  />{' '}
                </div>
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === 2)}
                >
                  <div>
                    <h3
                      style={{
                        color: banner2.title_color,
                        fontFamily: "'PT Sans', sans-serif",
                      }}
                    >
                      {banner2.title.split(' ').slice(0, 2).join(' ')}
                    </h3>
                    <h4
                      style={{
                        color: banner1.title_color,
                        fontFamily: "'PT Sans', sans-serif",
                      }}
                    >
                      {banner2.title.split(' ').slice(2).join(' ')}
                    </h4>
                    <div className="shop">
                      {' '}
                      <a href={banner2.url}>
                        shop now
                        <i className="fa fa-arrow-circle-right"></i>
                      </a>{' '}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div
            className="col-md-2 "
            style={{
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid gray',
            }}
            onMouseEnter={() => setHoveredBanner(1)} // Jab mouse aaye
            onMouseLeave={() => setHoveredBanner(null)}
          >
            <div
              className="collection-banner-main p-left banner-8 height-equal"
              style={{ minHeight: '200px' }}
            >
              <div
                className="collection-banner-contain"
                style={overlayStyle(hoveredBanner === 3)}
              >
                <div>
                  <h3>extra</h3>
                  <h3>50% off</h3>
                  <h1>sale</h1>
                  <h6>free shipping</h6>
                  <div className="shop">
                    {' '}
                    <a href="product-page(left-sidebar).html">
                      shop now
                      <i className="fa fa-arrow-circle-right"></i>
                    </a>{' '}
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

export default CollectionBanner

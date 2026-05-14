import React, { useEffect, useState } from 'react'

const Collection_Banner = () => {
  const [banners, setBanners] = useState([])
  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setBanners(data.data.slice(0, 4))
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
    <section className="collection-banner section-py-space b-g-white">
      <div className="custom-container">
        <div className="row collection-p4">
          {/* offer banner 1 */}
          {banner1 && (
            <div className="col-md-4">
              <div
                className="collection-banner-main banner-style4 p-center p-top text-center banner-16"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                }} // Position relative zaroori hai
                onMouseEnter={() => setHoveredBanner(1)} // Jab mouse aaye
                onMouseLeave={() => setHoveredBanner(null)}
              >
                <div
                  className="collection-img bg-size  border"
                  style={{
                    backgroundImage: `url(${banner1.image})`,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: '#ffff',
                    backgroundPosition: 'center center',
                    display: 'block',
                  }}
                >
                  <img
                    src={banner1.image}
                    className="img-fluid bg-img  "
                    alt={banner1.title}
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
                        fontSize: window.innerWidth ? '20px' : ' ',
                      }}
                    >
                      {banner1.title.split(' ').slice(0, 2).join(' ')}
                    </h3>
                    <h4
                      style={{
                        color: banner1.title_color,
                        fontSize: window.innerWidth ? '20px' : ' ',
                      }}
                    >
                      {banner1.title.split(' ').slice(2).join(' ')}
                    </h4>
                    <a href={banner1.url} className="btn btn-rounded btn-sm">
                      shop now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="col-md-4">
            <div className="row">
              {/* banner 4 */}
              {banner2 && (
                <div className="col-12">
                  <div
                    className="collection-banner-main banner-style4 text-center p-right banner-13"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(2)} // Jab mouse aaye
                    onMouseLeave={() => setHoveredBanner(null)}
                  >
                    <div
                      className="collection-img bg-size  border"
                      style={{
                        backgroundImage: `url(${banner2.image})`,
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundColor: '#ffff',
                        backgroundPosition: 'center center',
                        display: 'block',
                      }}
                    >
                      <img
                        src={banner2.image}
                        className="img-fluid bg-img  "
                        alt={banner2.title}
                        style={{ display: 'none' }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain "
                      style={overlayStyle(hoveredBanner === 2)}
                    >
                      <div>
                        <h3 style={{ color: banner2.title_color }}>
                          {banner2.title.split(' ').slice(0, 2).join(' ')}
                        </h3>
                        <h4 style={{ color: banner2.title_color }}>
                          {banner2.title.split(' ').slice(2).join(' ')}
                        </h4>
                        <a
                          href={banner2.url}
                          className="btn btn-rounded btn-sm"
                        >
                          shop now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* banner3 */}
              {banner3 && (
                <div className="col-12">
                  <div
                    className="collection-banner-main banner-style4 p-right text-center banner-13"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(3)} // Jab mouse aaye
                    onMouseLeave={() => setHoveredBanner(null)}
                  >
                    <div
                      className="collection-img bg-size  border"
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
                        className="img-fluid bg-img  "
                        alt={banner3.title}
                        style={{ display: 'none' }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain "
                      style={overlayStyle(hoveredBanner === 3)}
                    >
                      <div>
                        <h3 style={{ color: banner3.title_color }}>
                          {banner3.title.split(' ').slice(0, 2).join(' ')}
                        </h3>
                        <h4 style={{ color: banner3.title_color }}>
                          {banner3.title.split(' ').slice(2).join(' ')}
                        </h4>
                        <a
                          href={banner3.url}
                          className="btn btn-rounded btn-sm"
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

          {/* banner 4 */}
          {banner4 && (
            <div className="col-md-4">
              <div
                className="collection-banner-main banner-style4 p-center text-center p-top banner-16"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                }} // Position relative zaroori hai
                onMouseEnter={() => setHoveredBanner(4)} // Jab mouse aaye
                onMouseLeave={() => setHoveredBanner(null)}
              >
                <div
                  className="collection-img bg-size  border"
                  style={{
                    backgroundImage: `url(${banner4.image})`,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: '#ffff',
                    backgroundPosition: 'center center',
                    display: 'block',
                  }}
                >
                  <img
                    src={banner4.image}
                    className="img-fluid bg-img  "
                    alt={banner4.title}
                    style={{ display: 'none' }}
                  />
                </div>
                <div
                  className="collection-banner-contain "
                  style={overlayStyle(hoveredBanner === 4)}
                >
                  <div>
                    <h3 style={{ color: banner4.title_color }}>
                      {banner4.title.split(' ').slice(0, 2).join(' ')}
                    </h3>
                    <h4 style={{ color: banner4.title_color }}>
                      {banner4.title.split(' ').slice(2).join(' ')}
                    </h4>
                    <a href={banner4.url} className="btn btn-rounded btn-sm">
                      shop now
                    </a>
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

export default Collection_Banner

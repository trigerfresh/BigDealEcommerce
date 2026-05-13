import React, { useEffect, useState } from 'react'

const Banner1 = () => {
  const [banners, setBanners] = useState([])
  const [hoveredIndex, setHoveredIndex] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => setBanners(Array.isArray(data.data) ? data.data : []))
      .catch((err) => console.error(err))
  }, [])

  const getBanner = (index) => banners[index] || {}

  // Function to split title into first 2 words and remaining
  const splitTitle = (title) => {
    if (!title) return ['', '']
    const words = title.split(' ')
    const h3 = words.slice(0, 2).join(' ')
    const h4 = words.slice(2).join(' ')
    return [h3, h4]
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
    <section className="collection-banner b-g-white section-py-space mt-1">
      <div className="custom-container">
        <div className="row collection-p3">
          <div className="col-md-4">
            <div className="row">
              {[0, 1].map((i) => {
                const banner = getBanner(i)
                const [h3Title, h4Title] = splitTitle(banner.title)
                return (
                  <div
                    className="col-md-12"
                    key={i}
                    style={{ position: 'relative' }}
                  >
                    <div
                      className="collection-banner-main p-left text-center banner-style5 banner-13 border"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                      // Pass the unique index here
                      onMouseEnter={() => setHoveredIndex(i)}
                      onMouseLeave={() => setHoveredIndex(null)}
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
                        style={overlayStyle(hoveredIndex === i)}
                      >
                        <div>
                          <h3
                            style={{
                              color: banner.title_color,
                              fontSize: window.innerWidth < 576 ? '20px' : ' ',
                            }}
                          >
                            {h3Title}
                          </h3>
                          <h4
                            style={{
                              color: banner.title_color,
                              fontSize: window.innerWidth < 576 ? '20px' : ' ',
                            }}
                          >
                            {h4Title}
                          </h4>
                          <a
                            href={banner.url}
                            className="btn btn-rounded btn-sm"
                          >
                            shop now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="col-md-8">
            <div className="row">
              {[2, 3].map((i) => {
                const banner = getBanner(i)
                const [h3Title, h4Title] = splitTitle(banner.title)
                return (
                  <div
                    className="col-md-6"
                    key={i}
                    style={{ position: 'relative' }}
                  >
                    <div
                      className="collection-banner-main p-left text-center banner-style5 banner-13 border"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                        border: '1px solid gray',
                      }}
                      // Pass the unique index here
                      onMouseEnter={() => setHoveredIndex(i)}
                      onMouseLeave={() => setHoveredIndex(null)}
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
                        style={overlayStyle(hoveredIndex === i)}
                      >
                        <div>
                          <h3
                            style={{
                              color: banner.title_color,
                              fontSize: window.innerWidth < 576 ? '20px' : ' ',
                            }}
                          >
                            {h3Title}
                          </h3>
                          <h4
                            style={{
                              color: banner.title_color,
                              fontSize: window.innerWidth < 576 ? '20px' : ' ',
                            }}
                          >
                            {h4Title}
                          </h4>
                          <a
                            href={banner.url}
                            className="btn btn-rounded btn-sm"
                          >
                            shop now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}

              <div className="col-md-12">
                {(() => {
                  const banner = getBanner(4)
                  const [h3Title, h4Title] = splitTitle(banner.title)
                  const currentIndex = 4
                  return (
                    <div
                      className="collection-banner-main p-left text-center banner-style5 banner-13 border"
                      style={{ position: 'relative', overflow: 'hidden' }}
                      // Error Fix 1: hoveredIndex ko 4 set karein
                      onMouseEnter={() => setHoveredIndex(currentIndex)}
                      onMouseLeave={() => setHoveredIndex(null)}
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
                        style={overlayStyle(hoveredIndex === currentIndex)}
                      >
                        <div>
                          <h3
                            style={{
                              color: banner.title_color,
                              fontSize: window.innerWidth < 576 ? '20px' : ' ',
                            }}
                          >
                            {h3Title}
                          </h3>
                          <h4
                            style={{
                              color: banner.title_color,
                              fontSize: window.innerWidth < 576 ? '20px' : ' ',
                            }}
                          >
                            {h4Title}
                          </h4>
                          <a
                            href={banner.url}
                            className="btn btn-rounded btn-sm"
                          >
                            shop now
                          </a>
                        </div>
                      </div>
                    </div>
                  )
                })()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Banner1

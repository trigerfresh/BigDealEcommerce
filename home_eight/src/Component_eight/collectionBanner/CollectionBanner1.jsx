import React, { useEffect, useState } from 'react'

const CollectionBanner1 = () => {
  const [slide1, setSlide1] = useState(null) // furniture6.jpg
  const [slide2, setSlide2] = useState(null) // furniture7.jpg

  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setSlide1(data.data[5])
        setSlide2(data.data[6])
      })
      .catch((err) => console.error(err))
  }, [])

  const renderTitle = (title) => {
    if (!title) return null

    const words = title.split(' ')
    const h3 = words.slice(0, 2).join(' ')
    const h4 = words.slice(2).join(' ')

    return (
      <>
        <h3>{h3}</h3>
        <h4>{h4}</h4>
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
    <section className="collection-banner layout-3">
      <div className="custom-container">
        <div className="row layout-3-collection">
          {/* Slide 1 */}
          <div className="col-md-6">
            {slide1 ? (
              <div
                className="collection-banner-main banner-12 banner-style3 text-center p-right border"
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
                    backgroundImage: `url(${slide1.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    display: 'block',
                  }}
                />
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === 1)}
                >
                  <div>
                    <p style={{ color: slide1?.title_color }}>
                      {renderTitle(slide1.title)}
                    </p>
                    <a
                      href="product-page(left-sidebar).html"
                      className="btn btn-rounded btn-xs"
                    >
                      shop now
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <p>Loading Slide 1...</p>
            )}
          </div>

          {/* Slide 2 */}
          <div className="col-md-6">
            {slide2 ? (
              <div
                className="collection-banner-main banner-12 banner-style3 text-center p-right border"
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
                    backgroundImage: `url(${slide2.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    display: 'block',
                  }}
                />
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === 2)}
                >
                  <div>
                    <p style={{ color: slide2?.title_color }}>
                      {renderTitle(slide2.title)}
                    </p>
                    <a
                      href="product-page(left-sidebar).html"
                      className="btn btn-rounded btn-xs"
                    >
                      shop now
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <p>Loading Slide 2...</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CollectionBanner1

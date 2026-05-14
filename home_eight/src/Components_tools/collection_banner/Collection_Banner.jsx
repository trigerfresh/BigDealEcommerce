import React, { useEffect, useState } from 'react'

const Collection_Banner = () => {
  const [banners, setBanners] = useState([])
  const [hoveredIndex, setHoveredIndex] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => setBanners(data.data.slice(0, 3)))
      .catch((err) => console.error(err))
  }, [])

  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    // zIndex: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    opacity: isHovered ? 1 : 0,
    // FIX: Changed 'visibility' to 'visible'
    visibility: isHovered ? 'visible' : 'hidden',
    transition: 'all 0.4s ease-in-out',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    cursor: 'pointer',
    // FIX: Changed 'none' to 'auto' so you can click the button
    pointerEvents: isHovered ? 'auto' : 'none',
  })

  return (
    <section className="collection-banner section-py-space b-g-white">
      <div className="container-fluid">
        <div className="row collection2">
          {/* Banner 1 */}
          {banners.map((banner, index) => (
            <div
              className="col-md-4"
              style={{ position: 'relative' }}
              key={index}
            >
              <div
                className="collection-banner-main p-left text-center banner-style3 banner-13 border"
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
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    display: 'block',
                  }}
                />
                <img
                  src={banner.image}
                  className="img-fluid bg-img"
                  alt="banner"
                  style={{ display: 'none' }}
                />
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredIndex === index)}
                >
                  <div>
                    <h3
                      style={{
                        color: banner.title_color,
                        fontSize: window.innerWidth < 576 ? '18px' : ' ',
                      }}
                    >
                      {banner.title || 'Special Offer'}
                    </h3>
                    <h4
                      style={{
                        color: banner.title_color,
                        fontSize: window.innerWidth < 576 ? '18spx' : ' ',
                      }}
                    >
                      {banner.subtitle || 'Power Tools'}
                    </h4>
                    <a href={banner.url} className="btn btn-rounded btn-sm">
                      shop now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Collection_Banner

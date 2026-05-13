import React, { useEffect, useState } from 'react'

const Collection_Banner = () => {
  const [banners, setBanners] = useState([])
  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => setBanners((data?.data || []).slice(2, 5)))
      .catch((err) => console.error(err))
  }, [])

  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    // zIndex: 2,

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
    <section className="collection-banner section-py-space bg-white">
      <div className="container-fluid">
        <div className="row collection2">
          {banners.slice(0, 3).map((banner, index) => (
            <div
              className="col-md-4"
              key={index}
              style={{
                position: 'relative',
                overflow: 'hidden',
              }} // Position relative zaroori hai
              onMouseEnter={() => setHoveredBanner(index)} // Jab mouse aaye
              onMouseLeave={() => setHoveredBanner(null)}
            >
              <div className="collection-banner-main p-right banner-9">
                <div
                  className="collection-img bg-size border"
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
                    className="img-fluid bg-img  "
                    alt={banner.title}
                    style={{ display: 'none' }}
                  />
                </div>
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === index)}
                >
                  <div>
                    <h3
                      style={{
                        color: banner.title_color,
                        fontSize: window.innerWidth < 576 ? '30px' : ' ',
                      }}
                    >
                      {banner.title.split(' ').slice(0, 1).join(' ')}
                    </h3>
                    <h4
                      style={{
                        color: banner.title_color,
                        fontSize: window.innerWidth < 576 ? '30px' : ' ',
                      }}
                    >
                      {banner.title.split(' ').slice(1, 2).join()}
                    </h4>
                    <div
                      className="shop"
                      style={{
                        fontSize: window.innerWidth < 576 ? '20px' : ' ',
                      }}
                    >
                      <a href={banner.url}>
                        shop now
                        <i className="fa fa-arrow-circle-right"></i>
                      </a>
                    </div>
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

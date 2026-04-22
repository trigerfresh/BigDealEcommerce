import React, { useEffect, useState } from 'react'

const Collection_Banner = () => {
  const [banners, setBanners] = useState([])

  // Step 1: Hover state track karne ke liye state add ki
  const [hoveredBanner, setHoveredBanner] = useState(null) // 1, 2, ya 3 store karega

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setBanners(data.data.slice(1, 4))
      })
      .catch((err) => console.error('Error fetching banners : ', err))
  }, [])

  const banner1 = banners[0]
  const banner2 = banners[1]
  const banner3 = banners[2]

  // Step 2: Ek common overlay style function banaya, purani styles ke saath interfere na karne ke liye
  const overlayStyle = (isHovered) => ({
    // Positioning details taaki ye image ke upar sahi se baithe
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    //zIndex: 5,  Image se upar rakhne ke liye

    // Centering content
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',

    // Toggle Effect (Key Change)
    opacity: isHovered ? 1 : 0, // Hover pe 1 (visible), otherwise 0 (hidden)
    visibility: isHovered ? 'visible' : 'hidden', // Accessibility aur clicks ke liye zaroori

    // Smooth transition
    transition: 'all 0.4s ease-in-out',

    // Screenshot jaisa background (dark semi-transparent)
    backgroundColor: 'rgba(0,0,0,0.5)',
    cursor: 'pointer',
  })

  return (
    <section className="collection-banner section-pt-space">
      <div className="custom-container">
        <div className="row collection collection-layout1">
          {banner1 && (
            <div className="col-md-4 offset-xl-2 p-r-md-0">
              <div
                className="collection-banner-main p-left border"
                // Step 3: Event Handlers aur required inline styles add kiye
                onMouseEnter={() => setHoveredBanner(1)} // Jab mouse aaye
                onMouseLeave={() => setHoveredBanner(null)} // Jab mouse jaye
                style={{
                  position: 'relative', // Overlay ke liye alignment fix
                }}
              >
                <div
                  className="collection-img bg-size"
                  style={{
                    backgroundImage: `url(${banner1?.image})`,
                    backgroundSize: 'contain',
                    backgroundPosition: 'center center',
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: '#ffff',
                    display: 'block',
                  }}
                >
                  <img
                    src={banner1?.image}
                    className="img-fluid bg-img"
                    alt={banner1?.title}
                    style={{ display: 'none' }}
                  />
                </div>

                {/* Step 4: Is contain div ko relative se absolute kiya overlay function se */}
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === 1)} // Hover condition check
                >
                  <div>
                    <h3 style={{ color: banner1.title_color }}>
                      {' '}
                      {/* Screenshot jaisa white text */}
                      {banner1.title.split(' ').slice(0, 1).join(' ')}
                    </h3>
                    <h4 style={{ color: banner1.title_color }}>
                      {banner1.title.split(' ').slice(1, 3).join(' ')}
                    </h4>
                    <div className="shop">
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
            <div className="col-md-4 col-4">
              <div
                className="collection-banner-main p-left border"
                // Step 3: Event Handlers for Banner 2
                onMouseEnter={() => setHoveredBanner(2)}
                onMouseLeave={() => setHoveredBanner(null)}
                style={{
                  position: 'relative', // Overlay position fix
                }}
              >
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
                    className="img-fluid bg-img"
                    alt={banner2.title}
                    style={{ display: 'none' }}
                  />
                </div>

                {/* Step 4: Styling contain div for Banner 2 */}
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === 2)} // Hover condition check
                >
                  <div>
                    <h3 style={{ color: banner2.title_color }}>
                      {banner2.title.split(' ').slice(0, 1).join(' ')}
                    </h3>
                    <h4 style={{ color: banner2.title_color }}>
                      {banner2.title.split(' ').slice(1, 3).join(' ')}
                    </h4>
                    <div className="shop">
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
            <div className="col-md-2 ps-md-0">
              <div
                className="collection-banner-main p-top banner-6 border"
                // Step 3: Event Handlers for Banner 3
                onMouseEnter={() => setHoveredBanner(3)}
                onMouseLeave={() => setHoveredBanner(null)}
                style={{
                  position: 'relative', // Overlay position fix
                }}
              >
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
                    className="img-fluid bg-img"
                    alt={banner3.title}
                    style={{ display: 'none' }}
                  />
                </div>

                {/* Step 4: Styling contain div for Banner 3 */}
                <div
                  className="collection-banner-contain"
                  style={overlayStyle(hoveredBanner === 3)} // Hover condition check
                >
                  <div>
                    <h6 style={{ color: banner3.title_color, margin: 0 }}>
                      {banner3.title.split(' ').slice(0, 1).join(' ')}
                    </h6>
                    <h4 style={{ color: banner3.title_color, margin: 0 }}>
                      {banner3.title.split(' ').slice(1, 3).join(' ')}
                    </h4>
                    <div className="shop">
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
        </div>
      </div>
    </section>
  )
}

export default Collection_Banner

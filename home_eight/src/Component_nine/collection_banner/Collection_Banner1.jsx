import React, { useEffect, useState } from 'react'

const Collection_Banner1 = () => {
  const [slide1, setSlide1] = useState(null)
  const [slide2, setSlide2] = useState(null)

  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/offer-banners')

        if (!res.ok) {
          throw new Error('Network response was not ok')
        }

        const data = await res.json()
        console.log('BANNERS:', data)

        if (data.success && Array.isArray(data.data)) {
          setSlide1(data.data[5] || null)
          setSlide2(data.data[6] || null)

          // ✅ correct logging
          console.log('Slide1:', data.data[6])
          console.log('Slide2:', data.data[7])
        }
      } catch (err) {
        console.error('Error fetching banners:', err)
      }
    }

    fetchBanners()
  }, [])

  const renderTitle = (title) => {
    if (!title) return null

    const words = title.split(' ')
    const mid = Math.ceil(words.length / 2)

    return (
      <>
        <h3 style={{ color: slide2?.title_color }}>
          {words.slice(0, mid).join(' ')}
        </h3>
        <h4 style={{ color: slide2?.title_color }}>
          {words.slice(mid).join(' ')}
        </h4>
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
    <section className="collection-banner ">
      <div className="custom-container">
        <div className="row layout-3-collection">
          <div className="col-md-6">
            <div
              className="collection-banner-main p-left  banner-13 text-center banner-style1"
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
                  backgroundImage: `url(${slide1?.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center center',
                  display: 'block',
                }}
              >
                <img
                  src={slide1?.image}
                  className="img-fluid bg-img  "
                  alt={slide1?.title}
                  style={{ display: 'none' }}
                />
              </div>
              <div
                className="collection-banner-contain text-center"
                style={overlayStyle(hoveredBanner === 1)}
              >
                <div>
                  {renderTitle(slide1?.title)}

                  <div className="shop">
                    <a href={slide1?.url} className="btn btn-solid btn-sm">
                      shop now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6 ">
            <div
              className="collection-banner-main p-left text-center banner-13 banner-style1  collection-color4 "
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
                  backgroundImage: `url(${slide2?.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center center',
                  display: 'block',
                }}
              >
                <img
                  src={slide2?.image}
                  className="img-fluid bg-img  "
                  alt={slide2?.image}
                  style={{ display: 'none' }}
                />
              </div>
              <div
                className="collection-banner-contain text-center"
                style={overlayStyle(hoveredBanner === 2)}
              >
                <div>
                  {renderTitle(slide2?.title)}

                  <div className="shop">
                    <a href={slide2?.url} className="btn btn-solid btn-sm">
                      shop now
                    </a>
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

export default Collection_Banner1

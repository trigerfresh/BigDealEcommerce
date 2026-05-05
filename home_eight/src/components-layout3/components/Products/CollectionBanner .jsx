import React, { useEffect, useState } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const DEFAULT_IMAGE = '/assets/images/layout-3/collection-banner/1.jpg'

const CollectionBanner = () => {
  const [banners, setBanners] = useState([])
  const [hoverIndex, setHoverIndex] = useState(null)

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [isTablet, setIsTablet] = useState(
    window.innerWidth > 768 && window.innerWidth <= 1024,
  )

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth

      setIsMobile(width < 768)
      setIsTablet(width > 768 && width <= 1024)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5)
  }

  useEffect(() => {
    axios
      .get(`http://localhost:2600/api/offer-banners`)
      .then((res) => {
        const data = res.data?.data || []

        if (Array.isArray(data)) {
          const shuffled = shuffleArray(data)
          setBanners(shuffled)
        } else {
          setBanners([])
        }
      })
      .catch(() => {
        setBanners([])
      })
  }, [])

  // Safe image URL builder
  const getImageUrl = (path) => {
    if (!path) return DEFAULT_IMAGE

    const cleanPath = path.replace(/\\/g, '/')

    return `${cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`}`
  }

  // Only first 2 banners
  const displayBanners = banners.slice(0, 2)

  const overlayStyle = (i) => ({
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(255,255,255,0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    textAlign: 'center',

    opacity: hoverIndex === i ? 1 : 0,
    transform: hoverIndex === i ? 'scale(1)' : 'scale(1.1)',
    transition: 'all 0.3s ease',
    // pointerEvents: 'none',
  })

  return (
    <section className="collection-banner section-pb-space layout-3">
      <div className="custom-container">
        <div className="row layout-3-collection">
          {displayBanners.length > 0 ? (
            displayBanners.map((banner, index) => (
              <div
                className="col-md-6"
                key={banner._id || index}
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
              >
                <div className="collection-banner-main banner-7 p-left">
                  <div className="collection-img border p-2">
                    <img
                      src={banner.image}
                      className="img-fluid bg-img border"
                      alt={banner.title || 'banner'}
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = DEFAULT_IMAGE
                      }}
                      style={{
                        // width: '100%',
                        // height: '100%',
                        width: isMobile ? '440px' : '800px',
                        height: isMobile ? '170px' : '180px',
                        objectFit: 'contain',
                      }}
                    />
                  </div>

                  <div className="collection-banner-contain">
                    <div style={overlayStyle(index)}>
                      {/* <h3>{banner.title || "Title"}</h3> */}
                      <h3
                        style={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          lineHeight: '26px',
                          maxWidth: '300px',
                          wordBreak: 'break-word',
                        }}
                      >
                        {banner.title || 'Title'}
                      </h3>
                      {/* <h4>{banner.subTitle || 'Subtitle'}</h4> */}

                      {/* SHOP NOW LINK */}
                      <div className="shop">
                        {banner.url ? (
                          <a
                            href={banner.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Shop Now{' '}
                            <i className="fa fa-arrow-circle-right"></i>
                          </a>
                        ) : (
                          <a href="#">
                            Shop Now{' '}
                            <i className="fa fa-arrow-circle-right"></i>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <>
              {[1, 2].map((item) => (
                <div className="col-md-6" key={item}>
                  <div className="collection-banner-main banner-7 p-left">
                    <div className="collection-img">
                      <img
                        src={DEFAULT_IMAGE}
                        className="img-fluid bg-img"
                        alt="default banner"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                        }}
                      />
                    </div>

                    <div className="collection-banner-contain">
                      <div>
                        {/* <h3>Title</h3> */}
                        {/* <h4>Subtitle</h4> */}

                        <div className="shop">
                          <a href="#">
                            Shop Now{' '}
                            <i className="fa fa-arrow-circle-right"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default CollectionBanner

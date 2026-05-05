import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const BASE_URL = import.meta.env.VITE_API_BASE_URL
const DEFAULT_IMAGE = '/assets/images/layout-3/collection-banner/8.jpg'

const DiscountBanner = () => {
  const [banners, setBanners] = useState([])
  const [hoverIndex, setHoverIndex] = useState(null)

  const navigate = useNavigate()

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
          setBanners(shuffled.slice(8, 11))
        } else {
          setBanners([])
        }
      })
      .catch(() => setBanners([]))
  }, [])

  const getImageUrl = (path) => {
    if (!path) return DEFAULT_IMAGE
    const cleanPath = path.replace(/\\/g, '/')
    return `${cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`}`
  }

  const overlayStyle = (index) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255,255,255,0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    textAlign: 'center',

    // zIndex: 2,

    opacity: hoverIndex === index ? 1 : 0,
    transform: hoverIndex === index ? 'scale(1)' : 'scale(1.05)',
    transition: 'all 0.3s ease',
    // pointerEvents: 'none',
  })

  return (
    <section
      className="collection-banner section-pb-space"
      style={{ paddingTop: '30px' }}
    >
      <div className="container-fluid">
        <div className="row collection2 ">
          {banners.length > 0
            ? banners.map((banner, index) => (
                <div
                  className="col-12 col-md-4 d-flex"
                  key={banner._id || index}
                >
                  <div
                    className="collection-banner-main banner-1 w-100 h-100 border"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                    onMouseEnter={() => setHoverIndex(index)}
                    onMouseLeave={() => setHoverIndex(null)}
                  >
                    {/* IMAGE */}
                    <div className="collection-img border p-2">
                      <div>
                        <img
                          src={banner.image || DEFAULT_IMAGE}
                          className="img-fluid bg-img border"
                          alt={banner.title || 'banner'}
                          onError={(e) => {
                            e.target.onerror = null
                            e.target.src = DEFAULT_IMAGE
                          }}
                          style={{
                            backgroundImage: 'contain',
                            width: isMobile ? '440px' : '400px',
                            height: isMobile ? '170px' : '180px',
                          }}
                        />
                      </div>
                    </div>
                    {/* OVERLAY */}
                    <div style={overlayStyle(index)}>
                      {banner.title ? (
                        <h3
                          className="main-title"
                          style={{
                            fontSize: '16px',
                            lineHeight: '20px',
                            fontWeight: '600',
                          }}
                        >
                          {banner.title.split(' ').map((word, idx) => (
                            <span
                              key={idx}
                              style={{
                                display: 'block',
                                color: idx === 0 ? '#000' : '#000',
                              }}
                            >
                              {word}
                            </span>
                          ))}
                        </h3>
                      ) : (
                        <h3
                          className="main-title"
                          style={{
                            fontSize: '16px',
                            lineHeight: '20px',
                            fontWeight: '600',
                          }}
                        >
                          <span style={{ display: 'block', color: '#f1bb3a' }}>
                            Title
                          </span>
                          <span style={{ display: 'block', color: '#0083c1' }}>
                            Banner
                          </span>
                        </h3>
                      )}

                      <div className="shop">
                        <a
                          href={banner.url || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Shop Now <i className="fa fa-arrow-circle-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            : null}
        </div>
      </div>
    </section>
  )
}

export default DiscountBanner

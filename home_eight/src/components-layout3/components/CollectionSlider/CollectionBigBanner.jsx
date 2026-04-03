import React, { useEffect, useState } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL
const DEFAULT_IMAGE = '/assets/images/layout-3/collection-banner/2.jpg'

const CollectionBigBanner = () => {
  const [banners, setBanners] = useState([])

  // Shuffle helper
  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5)

  // Fetch offer banners
  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/offer-banners`)
      .then((res) => {
        const data = res.data?.data || []
        if (Array.isArray(data) && data.length > 0) {
          const shuffled = shuffleArray(data)
          setBanners(shuffled)
        } else {
          setBanners([])
        }
      })
      .catch((err) => {
        console.error('Error fetching offer banners:', err)
        setBanners([])
      })
  }, [])

  // Ensure at least 7 banners for layout
  let displayBanners = [...banners]
  while (displayBanners.length < 7) {
    displayBanners.push({
      id: `default-${displayBanners.length}`,
      title: 'Default Title',
      image: null,
      url: '#',
    })
  }

  displayBanners = shuffleArray(displayBanners)

  // Render single banner with title, gray border and Shop Now button below
  const renderBanner = (banner, extraClass = '', height = '170px') => {
    const imagePath = banner.image || DEFAULT_IMAGE

    return (
      <div
        className={`collection-banner-main banner-2 p-3 ${extraClass}`}
        style={{
          position: 'relative',
          height: 'auto',
          marginBottom: '15px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
        }}
      >
        {/* Title above image */}

        <div
          className="collection-img"
          style={{
            height,
            overflow: 'hidden',
            borderRadius: '8px',
            border: '1px solid #ccc', // Gray border added here
            width: '100%',
          }}
        >
          <img
            src={imagePath}
            className="img-fluid"
            alt={banner.title || 'banner'}
            onError={(e) => (e.currentTarget.src = DEFAULT_IMAGE)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              borderRadius: '8px',
              display: 'block',
            }}
          />
        </div>

        {/* Shop Now button below image */}
        <div style={{ marginTop: '8px', textAlign: 'center', width: '100%' }}>
          <h5
            style={{
              marginBottom: '8px',
              fontSize: '16px',
              color: '#333',
              textAlign: 'center',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              width: '100%',
            }}
            title={banner.title}
          >
            {banner.title || 'Title'}
          </h5>
          <a
            href={banner.url || '#'}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '8px 16px',
              backgroundColor: '#f1bb3a',
              color: '#000',
              borderRadius: '5px',
              textDecoration: 'none',
              fontWeight: 'bold',
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            Shop Now
          </a>
        </div>
      </div>
    )
  }

  return (
    <section className="collection-banner b-g-white">
      <div className="custom-container">
        <div className="row">
          {/* LEFT - 4 small banners */}
          <div className="col-lg-3">
            <div className="row g-3">
              {displayBanners.slice(0, 4).map((banner, index) => (
                <div
                  key={`${banner.id}-${index}`}
                  className="col-6"
                  style={{ display: 'flex', flexDirection: 'column' }}
                >
                  {renderBanner(banner)}
                </div>
              ))}
            </div>
          </div>

          {/* MIDDLE - 1 big banner */}
          <div
            className="col-lg-6 mb-3"
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            {displayBanners[4] && renderBanner(displayBanners[4], '', '360px')}
          </div>

          {/* RIGHT - 2 small banners */}
          <div className="col-lg-3">
            {displayBanners.slice(5, 7).map((banner, index) => (
              <div key={`${banner.id}-${index}`} className="mb-3">
                {renderBanner(banner)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CollectionBigBanner

import React, { useEffect, useState } from 'react'
import axios from 'axios'

const DiscountBanner = () => {
  const [banners, setBanners] = useState([])
  const DEFAULT_IMAGE = '/assets/images/layout-2/menu-banner/1.jpg'

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5)
  }

  useEffect(() => {
    axios
      .get('http://localhost:2600/api/offer-banners')
      .then((response) => {
        const data = response.data?.data || []

        if (Array.isArray(data)) {
          const shuffled = shuffleArray(data)
          setBanners(shuffled)
        } else {
          setBanners([])
        }
      })
      .catch((error) => {
        console.error('Error fetching banners:', error)
        setBanners([])
      })
  }, [])

  if (banners.length === 0) {
    return <p>Loading banners...</p>
  }

  return (
    <section className="discount-banner">
      <div className="container">
        <div className="row">
          {banners.slice(0, 3).map((banner) => {
            // ✅ CLEAN IMAGE URL
            let imagePath = banner.image
              ? banner.image
                  .replace(/\\/g, '/')
                  .replace(/\/\/+/g, '/')
                  .replace('https:/', 'https://')
              : DEFAULT_IMAGE

            return (
              <div
                className="col-lg-4 col-md-6 col-sm-12 mb-3"
                key={banner.id} // ✅ FIXED (_id → id)
              >
                <div className="discount-banner-contain text-center">
                  <img
                    src={imagePath}
                    alt={banner.title || 'Banner'}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_IMAGE
                    }}
                    style={{
                      width: '100%',
                      height: '150px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      border: '1px solid #ccc',
                    }}
                  />

                  {/* Shop Now button below image */}
                  <div
                    style={{
                      marginTop: '8px',
                      textAlign: 'center',
                      width: '100%',
                    }}
                  >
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
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default DiscountBanner

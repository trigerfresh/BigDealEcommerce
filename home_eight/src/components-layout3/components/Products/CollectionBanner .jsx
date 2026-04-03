import React, { useEffect, useState } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const DEFAULT_IMAGE = '/assets/images/layout-3/collection-banner/1.jpg'

const CollectionBanner = () => {
  const [banners, setBanners] = useState([])

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5)
  }

  useEffect(() => {
    axios
      .get(`${BASE_URL}/admin/get-active-offer-banners`)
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

  return (
    <section className="collection-banner section-pb-space layout-3">
      <div className="custom-container">
        <div className="row layout-3-collection">
          {displayBanners.length > 0 ? (
            displayBanners.map((banner, index) => (
              <div className="col-md-6" key={banner._id || index}>
                <div className="collection-banner-main banner-7 p-left">
                  <div className="collection-img">
                    <img
                      src={
                        banner.image ? getImageUrl(banner.image) : DEFAULT_IMAGE
                      }
                      className="img-fluid bg-img"
                      alt={banner.title || 'banner'}
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = DEFAULT_IMAGE
                      }}
                    />
                  </div>

                  <div className="collection-banner-contain">
                    <div>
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
                      <h4>{banner.subTitle || 'Subtitle'}</h4>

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
                      />
                    </div>

                    <div className="collection-banner-contain">
                      <div>
                        <h3>Title</h3>
                        <h4>Subtitle</h4>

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

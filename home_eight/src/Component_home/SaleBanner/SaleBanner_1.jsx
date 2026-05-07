import React, { useEffect, useState } from 'react'

const SaleBanner_1 = () => {
  const [banners, setBanners] = useState([])
  const [hoveredBanner, setHoveredBanner] = useState(null)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setBanners(data.data)
        }
      })
      .catch((err) => console.error('Error fetching banners : ', err))
  }, [])

  const banner = banners[11]
  if (!banner) return null

  // ✅ Overlay style
  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',

    backgroundColor: 'rgba(0, 0, 0, 0.5)',

    opacity: isHovered ? 1 : 0,
    visibility: isHovered ? 'visible' : 'hidden',

    transition: 'all 0.4s ease-in-out',
    // zIndex: 2,
  })

  return (
    <section
      className="sale-banenr banner-style2 section-big-mb-space bg-size border"
      style={{
        backgroundImage: `url(${banner.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        // objectFit: 'contain',
        position: 'relative',
        overflow: 'hidden',
        height: '400px',
        width: '100%',
      }}
      onMouseEnter={() => setHoveredBanner(5)}
      onMouseLeave={() => setHoveredBanner(null)}
    >
      {/* Hidden image */}
      <img src={banner.image} alt={banner.title} style={{ display: 'none' }} />

      {/* 🔥 HOVER OVERLAY */}
      <div style={overlayStyle(hoveredBanner === 5)}>
        <h2
          style={{
            color: banner.title_color,
            fontWeight: 600,
            marginBottom: '15px',
            textAlign: 'center',
          }}
        >
          {banner.title}
        </h2>

        <a href={banner.url} className="btn btn-rounded">
          Shop Now
        </a>
      </div>
    </section>
  )
}

export default SaleBanner_1

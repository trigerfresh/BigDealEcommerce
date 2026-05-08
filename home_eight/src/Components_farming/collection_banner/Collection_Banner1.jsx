import React, { useEffect, useState } from 'react'

const Collection_Banner1 = () => {
  const [banners, setBanners] = useState([])
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setBanners(data.data)
      })
      .catch((err) => console.error('Error fetching banners : ', err))
  }, [])

  const banner = banners[4]

  if (!banner) return null

  // --- STYLES ---

  const sectionStyle = {
    backgroundImage: `url(${banner.image})`,
    backgroundSize: 'contain',
    backgroundRepeat: 'no-repeat',
    backgroundColor: '#ffff',
    backgroundPosition: 'center center',
    position: 'relative',
    height: '450px', // Banner ki height
    width: '100%',
    overflow: 'hidden',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center', // Vertical Center
    justifyContent: 'center', // Horizontal Center
  }

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Thoda dark overlay taaki text white dikhe
    opacity: isHovered ? 1 : 0,
    transition: 'opacity 0.5s ease',
    zIndex: 1,
  }

  const contentStyle = {
    position: 'relative',
    zIndex: 2,
    textAlign: 'center',
    // Default hidden and slightly moved down for animation
    opacity: isHovered ? 1 : 0,
    transform: isHovered ? 'translateY(0)' : 'translateY(20px)',
    transition: 'all 0.5s ease-in-out',
  }

  return (
    <section
      className="sale-banenr bg-size border"
      style={sectionStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Image Toggle Overlay */}
      <div style={overlayStyle}></div>

      {/* Invisible Image for SEO/Layout */}
      <img src={banner.image} alt={banner.title} style={{ display: 'none' }} />

      <div className="custom-container" style={{ width: '100%' }}>
        <div className="row justify-content-center">
          <div className="col-12">
            {/* Middle Content Wrapper */}
            <div style={contentStyle}>
              <h4
                style={{
                  color: '#fff',
                  fontSize: '18px',
                  marginBottom: '10px',
                }}
              >
                {banner.title.split(' ').slice(0, 4).join(' ')}
              </h4>
              <h2
                style={{
                  color: '#fff',
                  fontSize: '40px',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                }}
              >
                {banner.title.split(' ').slice(4, 6).join(' ')}
              </h2>
              <h3 style={{ color: '#fff', fontSize: '24px', margin: '10px 0' }}>
                {banner.title.split(' ').slice(6).join(' ')}
              </h3>

              <div style={{ marginTop: '20px' }}>
                <a
                  href={banner.url}
                  className="btn btn-solid btn-rounded"
                  style={{
                    // backgroundColor: '#ff6a00',
                    color: '#fff',
                    padding: '12px 30px',
                    border: 'none',
                    fontWeight: 'bold',
                    display: 'inline-block',
                    borderRadius: '50px',
                  }}
                >
                  Shop Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Collection_Banner1

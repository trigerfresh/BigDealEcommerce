import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Banner2 = () => {
  const [banner, setBanner] = useState(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/offer-banners')
        const list = Array.isArray(res.data?.data) ? res.data.data : []

        if (list.length > 5) {
          setBanner(list[5])
        } else if (list.length > 0) {
          setBanner(list[0])
        } else {
          setBanner(null)
        }
      } catch (err) {
        console.error('Error fetching banner:', err)
      }
    }
    fetchBanner()
  }, [])

  if (!banner) return <p>Loading banner...</p>

  const titleWords = (banner?.title || '').split(' ')
  // Overlay logic
  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.5s ease',
    opacity: isHovered ? 1 : 0,
    visibility: isHovered ? 'visible' : 'hidden',
    zIndex: 1,
  }

  // Content logic (middle positioning)
  const contentStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: isHovered ? 'translate(-50%, -50%)' : 'translate(-50%, -40%)',
    zIndex: 2,
    transition: 'all 0.5s ease',
    opacity: isHovered ? 1 : 0, // Hover par hi dikhega
    textAlign: 'center',
    width: '100%',
  }

  return (
    <section
      className="sale-banenr banner-style1 bg-size"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundImage: `url(${banner.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        position: 'relative',
        height: '350px',
        overflow: 'hidden',
      }}
    >
      <img
        src={banner.image}
        alt="sale-banner"
        className="img-fluid bg-img"
        style={{ display: 'none' }}
      />

      {/* Overlay */}
      <div style={overlayStyle}></div>

      {/* Text aur Button - Exact Middle logic */}
      <div className="sale-banenr-contain" style={contentStyle}>
        <div className="custom-container">
          <h4
            style={{
              color: banner.title_color,
              marginBottom: '10px',
              fontFamily: '"Balsamiq Sans", cursive',
            }}
          >
            {titleWords.slice(0, 4).join(' ')}
          </h4>
          <h2
            style={{
              color: '#fff',
              fontWeight: 'bold',
              lineHeight: '1.2',
              fontFamily: '"Balsamiq Sans", cursive',
              fontSize: window.innerWidth < 576 ? '25px' : '45px',
            }}
          >
            {titleWords.slice(4, 6).join(' ')}
          </h2>
          <h3
            style={{
              color: banner.title_color,
              margin: '10px 0',
              fontFamily: '"Balsamiq Sans", cursive',
              fontSize: window.innerWidth < 576 ? '25px' : ' ',
            }}
          >
            {titleWords.slice(6).join(' ')}
          </h3>

          <a
            href={banner.url}
            className="btn btn-rounded"
            style={{
              marginTop: '20px',
              // backgroundColor: '#ff6a00',
              color: '#fff',
              border: 'none',
              padding: '10px 25px',
            }}
          >
            Shop Now
          </a>
        </div>
      </div>
    </section>
  )
}

export default Banner2

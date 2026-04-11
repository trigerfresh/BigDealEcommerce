import React, { useEffect, useState } from 'react'

const SaleBanner_1 = () => {
  const [banners, setBanners] = useState([])

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setBanners(data.data) // ✅ correct
        }
      })
      .catch((err) => console.error('Error fetching banners : ', err))
  }, [])

  const banner = banners[9]

  if (!banner) return null

  return (
    <section
      className="sale-banenr banner-style2 section-big-mb-space bg-size border"
      style={{
        backgroundImage: `url(${banner.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        objectFit: 'contain',
      }}
    >
      <img
        src={banner.image}
        alt={banner.title}
        className="img-fluid bg-img"
        style={{ display: 'none' }}
      />

      <div className="custom-container">
        <div className="row">
          <div className="col-12 position-relative">
            <div className="sale-banenr-contain text-center p-right">
              <div>
                <h4
                  style={{
                    color: banner.title_color,

                    fontWeight: 600,
                    fontFamily: '"Poppins", sans-serif',
                    marginBottom: '14px',
                  }}
                >
                  {banner.title.split(' ').slice(0, 3).join(' ')}
                </h4>
                <h2
                  style={{
                    color: banner.title_color,
                    fontFamily: '"Days One", sans-serif',
                    fontWeight: 900,
                    textTransform: 'capitalize',
                    marginBottom: '15px',
                  }}
                >
                  {banner.title.split(' ').slice(3, 5).join(' ')}
                </h2>
                <h3>fashion trends</h3>

                {/* ✅ Use dynamic URL */}
                <a href={banner.url} className="btn btn-rounded">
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

export default SaleBanner_1

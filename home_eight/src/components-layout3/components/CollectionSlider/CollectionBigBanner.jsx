import React, { useEffect, useState } from 'react'
import axios from 'axios'

const CollectionBigBanner = () => {
  const [banners, setBanners] = useState([])
  const [hoverIndex, setHoverIndex] = useState(null)

  useEffect(() => {
    axios
      .get('http://localhost:2600/api/offer-banners')
      .then((res) => {
        const data = res.data?.data || []
        setBanners(Array.isArray(data) ? data : [])
      })
      .catch((err) => {
        console.error('Error fetching offer banners:', err)
        setBanners([])
      })
  }, [])

  const b = (i) => banners?.[i] || {}

  // ✅ MERGED OVERLAY STYLE (FIXED)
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

  const boxStyle = {
    position: 'relative',
    overflow: 'hidden',
    cursor: 'pointer',
  }

  const imgStyle = (img) => ({
    backgroundImage: `url(${img})`,
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    height: '100%',
    minHeight: '180px',
  })

  return (
    <section className="collection-banner b-g-white">
      <div className="custom-container">
        <div className="row">
          {/* LEFT SIDE */}
          <div className="col-lg-4 col-md-6">
            {/* ROW 1 */}
            <div className="row">
              {[0, 1].map((i) => (
                <div
                  key={i}
                  className="col-6 border"
                  style={boxStyle}
                  onMouseEnter={() => setHoverIndex(i)}
                  onMouseLeave={() => setHoverIndex(null)}
                >
                  <div style={imgStyle(b(i).image)} />

                  <div style={overlayStyle(i)}>
                    <h3 style={{ color: 'black' }}>{b(i).title}</h3>
                    <a
                      href={b(i).url}
                      style={{
                        color: '#0083c1',
                        fontWeight: '700',
                        fontSize: '10px',
                      }}
                    >
                      SHOP NOW <i class="fa fa-arrow-circle-right"></i>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* ROW 2 */}
            <div className="row mt-2">
              {[2, 3].map((i) => (
                <div
                  key={i}
                  className="col-6 border"
                  style={boxStyle}
                  onMouseEnter={() => setHoverIndex(i)}
                  onMouseLeave={() => setHoverIndex(null)}
                >
                  <div style={imgStyle(b(i).image)} />

                  <div style={overlayStyle(i)}>
                    <h3 style={{ color: 'black' }}>{b(i).title}</h3>
                    <a
                      href={b(i).url}
                      style={{
                        color: '#0083c1',
                        fontWeight: '700',
                        fontSize: '10px',
                      }}
                    >
                      SHOP NOW <i class="fa fa-arrow-circle-right"></i>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CENTER */}
          <div
            className="col-lg-4 col-md-6 border"
            style={boxStyle}
            onMouseEnter={() => setHoverIndex(4)}
            onMouseLeave={() => setHoverIndex(null)}
          >
            <div style={imgStyle(b(4).image)} />

            <div style={overlayStyle(4)}>
              <h3 style={{ color: 'black' }}>{b(4).title}</h3>
              <a
                href={b(4).url}
                style={{
                  color: '#0083c1',
                  fontWeight: '700',
                  fontSize: '10px',
                }}
              >
                SHOP NOW <i class="fa fa-arrow-circle-right"></i>
              </a>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-4 col-sm-12">
            {[5, 6].map((i) => (
              <div
                key={i}
                className="mb-2 border"
                style={boxStyle}
                onMouseEnter={() => setHoverIndex(i)}
                onMouseLeave={() => setHoverIndex(null)}
              >
                <div style={imgStyle(b(i).image)} />

                <div style={overlayStyle(i)}>
                  <h3 style={{ color: 'black' }}>{b(i).title}</h3>
                  <a
                    href={b(i).url}
                    style={{
                      color: '#0083c1',
                      fontWeight: '700',
                      fontSize: '10px',
                    }}
                  >
                    SHOP NOW <i class="fa fa-arrow-circle-right"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CollectionBigBanner

import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
// import MegaProduct from './MegaStoreProducts/MegaProduct'

const MegaStore = () => {
  const [banners, setBanners] = useState([])
  const [loading, setLoading] = useState(true)
  const [offerBanners, setOfferBanners] = useState([])

  const [hoveredBanner, setHoveredBanner] = useState(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992)
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/banners')

        if (res.data.success) {
          setBanners(res.data.data)
        }
      } catch (error) {
        console.error('Banner API Error:', error.message)
      }
    }

    const fetchOfferBanners = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/offer-banners')

        if (res.data.success) {
          setOfferBanners(res.data.data)
        }
      } catch (error) {
        console.error('Offer Banner API Error:', error.message)
      }
    }

    // 🔥 call one by one
    fetchBanners()
    fetchOfferBanners()

    setLoading(false)
  }, [])

  const banner1 = banners?.[0]
  const banner2 = banners?.[1]

  const getOfferData = (index) => {
    if (!offerBanners || offerBanners.length === 0) {
      return {
        image: 'https://via.placeholder.com/300x200',
        title: 'Loading...',
        url: '#',
      }
    }

    return offerBanners[index] || offerBanners[0]
  }

  const offer = getOfferData(0)
  const titleColor = offer.title_color

  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    // zIndex: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',

    opacity: isHovered ? 1 : 0,
    visibility: isHovered ? 'visible' : 'hidden',

    transition: 'all 0.4s ease-in-out',

    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    cursor: 'pointer',
  })

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
  }

  const words = banner2?.title ? banner2.title.split(' ') : []

  const firstLine = words.length > 0 ? words.slice(0, 2).join(' ') : ''
  const secondLine = words.length > 3 ? words.slice(2).join(' ') : ''

  const bannerHeight = isMobile ? '200px' : '460px'

  return (
    <>
      <section className="megastore-slide collection-banner section-py-space b-g-white">
        <div className="container-fluid">
          <div className="row mega-slide-block">
            <div className="col-xl-9 col-lg-12">
              <div
                className="row"
                style={{ marginLeft: isMobile ? 'none' : '10px' }}
              >
                {loading ? (
                  <div style={{ padding: '20px', fontSize: '18px' }}>
                    Loading banners...
                  </div>
                ) : (
                  <Slider {...settings}>
                    {/* Banner 1 */}
                    {banner1 && (
                      <div>
                        <div
                          className="slide-main bg-size border"
                          onMouseEnter={() => setHoveredBanner(0)}
                          onMouseLeave={() => setHoveredBanner(null)}
                          style={{
                            position: 'relative',
                            width: '100%',
                            height: bannerHeight,
                            overflow: 'hidden',
                            backgroundSize: 'cover',
                            backgroundImage: !isMobile
                              ? `url(${banner1.image})`
                              : 'none',
                          }}
                        >
                          {isMobile && (
                            <img
                              src={banner1.image}
                              alt="banner"
                              style={{
                                width: '100%',
                                height: bannerHeight,
                                objectPosition: 'center',
                                backgroundPosition: 'center',
                                position: 'relative',
                                left: '25%',
                              }}
                            />
                          )}

                          <div style={overlayStyle(hoveredBanner === 0)}></div>

                          <div
                            className="slide-contain"
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '100%',
                              height: '100%', // ⭐ IMPORTANT FIX
                              transform: 'none', // ⭐ remove translate on tablet issue
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              opacity: hoveredBanner === 0 ? 1 : 0,
                              transition: 'all 0.4s ease',
                              padding: isMobile ? '0 20px' : '0',
                            }}
                          >
                            <h2
                              style={{
                                color: banner1.title_color || '#fff',
                                // fontSize: 'calc(18px + (23 - 18) * ((100vw - 320px) / (1920 - 320)))',
                                letterSpacing: '1px',
                                fontWeight: 700,
                                fontFamily: '"Roboto", sans-serif',
                                textTransform: 'capitalize',
                                marginBottom: '11px',
                                textAlign: 'center',
                              }}
                            >
                              {banner1.title}
                            </h2>
                            <a
                              href={banner1.url}
                              className="btn btn-rounded btn-md"
                              style={{
                                marginTop: '10px',
                                display: 'block',
                              }}
                            >
                              Shop Now
                            </a>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Banner 2 */}
                    {banner2 && (
                      <div>
                        <div
                          className="slide-main bg-size border"
                          onMouseEnter={() => setHoveredBanner(1)}
                          onMouseLeave={() => setHoveredBanner(null)}
                          style={{
                            position: 'relative',
                            width: '100%',
                            height: bannerHeight,
                            overflow: 'hidden',
                            backgroundSize: 'cover',
                            backgroundImage: !isMobile
                              ? `url(${banner2.image})`
                              : 'none',
                          }}
                        >
                          {isMobile && (
                            <img
                              src={banner2.image}
                              alt="banner"
                              style={{
                                width: '100%',
                                height: bannerHeight,
                                objectPosition: 'center',
                                backgroundPosition: 'center',
                              }}
                            />
                          )}

                          <div style={overlayStyle(hoveredBanner === 1)}></div>

                          <div
                            className="slide-contain"
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '100%',
                              height: '100%', // ⭐ IMPORTANT FIX
                              transform: 'none', // ⭐ remove translate on tablet issue
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              opacity: hoveredBanner === 1 ? 1 : 0,
                              transition: 'all 0.4s ease',
                              padding: isMobile ? '0 20px' : '0',
                            }}
                          >
                            <h2
                              style={{
                                color: banner2?.title_color || '#fff',
                                letterSpacing: '1px',
                                fontWeight: 700,
                                fontFamily: '"Roboto", sans-serif',
                                textTransform: 'capitalize',
                                marginBottom: '11px',
                                textAlign: 'center',
                              }}
                            >
                              {firstLine}
                              <br />
                              {/* {secondLine} */}
                            </h2>
                            <a
                              href={banner2.url}
                              className="btn btn-rounded btn-md"
                              style={{
                                marginTop: '10px',
                                display: 'block',
                              }}
                            >
                              Shop Now
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </Slider>
                )}

                {/* Left Banner 1 */}
                <div className="col-md-6">
                  <div
                    className="collection-banner-main banner-18 banner-style7 collection-color13 p-left text-center ps-4 border"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(5)} // Jab mouse aaye
                    onMouseLeave={() => setHoveredBanner(null)}
                  >
                    <div
                      className="collection-img bg-size"
                      style={{
                        backgroundImage: `url(${getOfferData(0).image})`,
                        backgroundSize: isMobile ? 'contain' : 'cover',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center ',
                        display: 'block',
                      }}
                    >
                      <img
                        src={getOfferData(0).image}
                        className="img-fluid bg-img"
                        alt="banner"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: isMobile ? 'cover' : 'cover', // Ab ye perfect kaam karega
                          display: 'block',
                        }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain"
                      style={overlayStyle(hoveredBanner === 5)}
                    >
                      <div>
                        <h3
                          style={{
                            color: titleColor,
                            letterSpacing: '1px',
                            fontWeight: 700,
                            fontFamily: '"Days One", sans-serif',
                            textTransform: 'capitalize',
                            marginBottom: '11px',
                            fontSize: window.innerWidth < 992 ? '20px' : '',
                          }}
                        >
                          {getOfferData(0).title}
                        </h3>
                        <h4
                          style={{
                            color: titleColor,
                            fontSize: window.innerWidth < 992 ? '20px' : '',
                          }}
                        >
                          {getOfferData(0).subTitle || 'special offer'}
                        </h4>
                        <a
                          href={getOfferData(0).url}
                          className="btn btn-rounded btn-xs"
                        >
                          Shop Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Left Banner 2 */}
                <div className="col-md-6">
                  <div
                    className="collection-banner-main banner-18 banner-style7 collection-color9 p-left text-center border"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(4)} // Jab mouse aaye
                    onMouseLeave={() => setHoveredBanner(null)}
                  >
                    <div
                      className="collection-img bg-size"
                      style={{
                        backgroundImage: `url(${getOfferData(1).image})`,
                        backgroundSize: isMobile ? 'contain' : 'cover',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center ',
                        display: 'block',
                      }}
                    >
                      <img
                        src={getOfferData(1).image}
                        className="img-fluid bg-img"
                        alt="banner"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: isMobile ? 'contain' : 'cover', // Ab ye perfect kaam karega
                          display: 'block',
                        }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain"
                      style={overlayStyle(hoveredBanner === 4)}
                    >
                      <div>
                        <h3
                          style={{
                            color: titleColor,
                            letterSpacing: '1px',
                            fontWeight: 700,
                            fontFamily: '"Days One", sans-serif',
                            textTransform: 'capitalize',
                            marginBottom: '11px',
                            fontSize: window.innerWidth < 992 ? '20px' : '',
                          }}
                        >
                          {getOfferData(1).title || 'image2'}
                        </h3>
                        <h4
                          style={{
                            color: titleColor,
                            fontSize: window.innerWidth < 992 ? '20px' : '',
                          }}
                        >
                          {getOfferData(1).subTitle || 'weekend sale'}
                        </h4>
                        <a
                          href={getOfferData(1).url}
                          className="btn btn-rounded btn-xs"
                        >
                          Shop Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column Banners */}
            <div className="col-xl-3 col-lg-12">
              <div className="row collection-p6">
                {/* Right Banner 1 */}
                <div className="col-xl-12 col-lg-4 col-md-6">
                  <div
                    className="collection-banner-main banner-17 banner-style7 collection-color14 p-left text-center border"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(3)} // Jab mouse aaye
                    onMouseLeave={() => setHoveredBanner(null)}
                  >
                    <div
                      className="collection-img bg-size"
                      style={{
                        backgroundImage: `url(${getOfferData(2).image})`,
                        backgroundSize: isMobile ? 'contain' : 'cover',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center ',
                        display: 'block',
                        objectFit: 'cover',
                      }}
                    >
                      <img
                        src={getOfferData(2).image}
                        className="img-fluid bg-img"
                        alt="banner"
                        style={{
                          display: 'none',
                          objectFit: isMobile ? 'cover' : 'cover',
                        }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain"
                      style={overlayStyle(hoveredBanner === 3)}
                    >
                      <div>
                        <h3
                          style={{
                            color: titleColor,
                            letterSpacing: '1px',
                            fontWeight: 700,
                            fontFamily: '"Days One", sans-serif',
                            textTransform: 'capitalize',
                            marginBottom: '11px',
                            fontSize: window.innerWidth < 992 ? '20px' : '',
                          }}
                        >
                          {getOfferData(2).title}
                        </h3>
                        <h4
                          style={{
                            color: titleColor,
                            fontSize: window.innerWidth < 992 ? '20px' : '',
                          }}
                        >
                          {getOfferData(2).subTitle || 'best choice'}
                        </h4>
                        <a
                          href={getOfferData(2).url}
                          className="btn btn-rounded btn-xs"
                        >
                          Shop Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Banner 2 */}
                <div className="col-xl-12 col-lg-4 col-md-6">
                  <div
                    className="collection-banner-main banner-17 banner-style7 collection-color15 p-left text-center border"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      objectFit: 'cover',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(2)} // Jab mouse aaye
                    onMouseLeave={() => setHoveredBanner(null)}
                  >
                    <div
                      className="collection-img bg-size"
                      style={{
                        backgroundImage: `url(${getOfferData(4).image})`,
                        backgroundSize: isMobile ? 'contain' : 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center ',
                        display: 'block',
                        // color: {banner.title_color}
                      }}
                    >
                      <img
                        src={getOfferData(4).image}
                        className="img-fluid bg-img"
                        alt="banner"
                        style={{
                          display: 'none',
                          backgroundSize: 'contain',
                        }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain"
                      style={overlayStyle(hoveredBanner === 2)}
                    >
                      <div>
                        <h3
                          style={{
                            color: titleColor,
                            letterSpacing: '1px',
                            fontWeight: 700,
                            fontFamily: '"Days One", sans-serif',
                            textTransform: 'capitalize',
                            marginBottom: '11px',
                            fontSize: window.innerWidth < 992 ? '20px' : '',
                          }}
                        >
                          {getOfferData(4).title || 'Image2'}
                        </h3>
                        <h4
                          style={{
                            color: titleColor,
                            fontSize: window.innerWidth < 992 ? '20px' : '',
                          }}
                        >
                          {getOfferData(4).subTitle || 'now 70% off'}
                        </h4>
                        <a
                          href={getOfferData(4).url}
                          className="btn btn-rounded btn-xs"
                        >
                          Shop Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Banner 3 */}
                <div className="col-xl-12 col-lg-4 col-md-12">
                  <div
                    className="collection-banner-main banner-18 banner-style7 p-left text-center border"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                    }} // Position relative zaroori hai
                    onMouseEnter={() => setHoveredBanner(5)} // Jab mouse aaye
                    onMouseLeave={() => setHoveredBanner(null)}
                  >
                    <div
                      className="collection-img bg-size"
                      style={{
                        backgroundImage: `url(${getOfferData(3).image})`,
                        backgroundSize: isMobile ? 'contain' : 'cover',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center ',
                        display: 'block',
                      }}
                    >
                      <img
                        src={getOfferData(5).image}
                        className="img-fluid bg-img"
                        alt="banner"
                        style={{
                          width: '100%',
                          height: '100%',
                          backgroundSize: isMobile ? 'contain' : 'cover', // Ab ye perfect kaam karega
                          display: 'block',
                        }}
                      />
                    </div>
                    <div
                      className="collection-banner-contain"
                      style={overlayStyle(hoveredBanner === 5)}
                    >
                      <div>
                        <h3
                          style={{
                            color: titleColor,
                            letterSpacing: '1px',
                            fontWeight: 700,
                            fontFamily: '"Days One", sans-serif',
                            textTransform: 'capitalize',
                            marginBottom: '11px',
                            fontSize: window.innerWidth < 992 ? '20px' : '',
                          }}
                        >
                          {getOfferData(5).title || 'Image5'}
                        </h3>
                        <h4
                          style={{
                            color: titleColor,
                            fontSize: window.innerWidth < 992 ? '20px' : '',
                          }}
                        >
                          {getOfferData(5).subTitle || 'special offer'}
                        </h4>
                        <a
                          href={getOfferData(5).url}
                          className="btn btn-rounded btn-xs"
                        >
                          Shop Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default MegaStore

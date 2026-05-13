import React, { useState, useEffect } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './download.jfif'
import { Link } from 'react-router-dom'

const Hot_Deals = () => {
  const [products, setProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [slide1, setSlide1] = useState(null)
  const [hoveredBanner, setHoveredBanner] = useState(null)

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  const [isTablet, setIsTablet] = useState(
    window.innerWidth > 768 && window.innerWidth <= 1024,
  )

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024)
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/deals')
        const result = await res.json()

        if (result.success && Array.isArray(result.data)) {
          const shuffled = [...result.data].sort(() => 0.5 - Math.random())
          const limitedProducts = shuffled.slice(0, 4)
          setProducts(limitedProducts)
          if (limitedProducts.length > 0) setSelectedProduct(limitedProducts[0])
        }
      } catch (err) {
        console.error('Error fetching special products:', err)
      }
    }
    fetchProducts()
  }, [])

  useEffect(() => {
    fetch('http://localhost:2600/api/offer-banners')
      .then((res) => res.json())
      .then((data) => {
        setSlide1(data.data[4])
      })
      .catch((err) => console.error(err))
  }, [])

  const renderTitle = (title) => {
    if (!title) return null
    const words = title.split(' ')
    const h3 = words.slice(0, 2).join(' ')
    const h4 = words.slice(2).join(' ')
    return (
      <>
        <h3 style={{ color: '#fff' }}>{h3}</h3>
        <h4 style={{ color: '#fff' }}>{h4}</h4>
      </>
    )
  }

  const sliderSettings = {
    dots: false,
    infinite: products.length > 3,
    vertical: true,
    verticalSwiping: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,

    responsive: [
      {
        breakpoint: 768,
        settings: {
          vertical: true, // ✅ IMPORTANT
          verticalSwiping: true,
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          vertical: true,
          verticalSwiping: true,
          slidesToShow: 1,
        },
      },
    ],
  }

  // Effect Styles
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
    opacity: isHovered ? 1 : 0,
    visibility: isHovered ? 'visible' : 'hidden',
    transition: 'all 0.4s ease-in-out',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    zIndex: 1,
    cursor: 'pointer',
  })

  const contentStyle = (isHovered) => ({
    transition: 'all 0.5s ease',
    transform: isHovered ? 'translateY(0)' : 'translateY(20px)',
    zIndex: 3,
    textAlign: 'center',
  })

  if (!selectedProduct) return null

  return (
    <section className="hot-deal section-big-pb-space m-2 ">
      <div className="title3 title-big b-g-white text-left">
        <h4>today's hot deal</h4>
      </div>
      <div className="container-fluid border">
        <div className="row align-items-stretch">
          <div className="col-lg-9 d-flex">
            <div
              className="row align-items-center p-1 w-100 h-100"
              style={{ background: '#f2f2f2', margin: 0 }}
            >
              <div className="col-lg-6 text-center pe-4">
                <img
                  src={selectedProduct.image1 || defaultImg}
                  alt={selectedProduct.item_name}
                  className="img-fluid"
                  style={{ height: '450px', objectFit: 'contain' }}
                  onError={(e) => {
                    e.currentTarget.src = defaultImg
                  }}
                />
              </div>

              <div
                className="col-lg-4 d-flex align-items-center "
                style={{
                  textAlign: isMobile ? 'center' : 'left',
                }}
              >
                <div
                  className="w-100 text-start"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isMobile ? 'center' : 'flex-start',
                  }}
                >
                  <h2
                    className="mb-3"
                    style={{
                      color: '#444',
                      fontWeight: '700',
                      position: 'relative',
                    }}
                  >
                    {selectedProduct.item_name.split(' ').slice(0, 2).join(' ')}
                  </h2>
                  <ul
                    className="rating d-flex ps-0 mb-2"
                    style={{ listStyle: 'none' }}
                  >
                    {[...Array(4)].map((_, i) => (
                      <li key={i}>
                        <i className="fa fa-star text-warning"></i>
                      </li>
                    ))}
                    <li>
                      <i className="fa fa-star-o text-warning"></i>
                    </li>
                  </ul>
                  <div
                    className="mb-1"
                    style={{
                      textAlign: isMobile ? 'center' : 'left',
                      fontSize: isMobile ? '20px' : ' ',
                    }}
                    dangerouslySetInnerHTML={{
                      __html: selectedProduct.product_description,
                    }}
                  />
                  <div>
                    <h6
                      style={{
                        color: '#f78195',
                        fontWeight: '700',
                        fontSize: '16px',
                        lineHeight: '1',
                        marginBottom: '18px',
                        paddingTop: '10px',
                      }}
                    >
                      ₹{selectedProduct.mrp_price}{' '}
                      <span
                        style={{
                          color: '#C2C2C2',
                          fontWeight: '700',
                          fontSize: '16px',
                          lineHeight: '1',
                          marginBottom: '18px',
                          textDecoration: 'line-through',
                          paddingLeft: '15px',
                        }}
                      >
                        ₹{selectedProduct.sale_price}
                      </span>
                    </h6>
                  </div>
                  {/* <button className="btn btn-normal btn-md mt-3"> */}
                  <Link
                    className="btn btn-normal btn-md mt-3 p-2"
                    to={`/deals/${selectedProduct.productid}`}
                    className="btn btn-solid btn-sm "
                  >
                    Shop Now
                  </Link>
                  {/* </button> */}
                </div>
              </div>

              <div className="col-lg-2">
                <div
                  className="hot-deal-slider-wrapper"
                  style={{
                    height: '400px',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <div style={{ width: '120px' }}>
                    {' '}
                    {/* ✅ control width */}
                    <Slider {...sliderSettings}>
                      {products.map((product) => (
                        <div key={product.id} className="p-1">
                          <div
                            onClick={() => setSelectedProduct(product)}
                            style={{
                              cursor: 'pointer',
                              padding: '5px',
                              backgroundColor: '#fff',
                              border:
                                selectedProduct.id === product.id
                                  ? '2px solid #ff4c3b'
                                  : '2px solid transparent',
                            }}
                          >
                            <img
                              src={product.image1 || defaultImg}
                              alt={product.title}
                              className="img-fluid mx-auto"
                              style={{
                                height: '90px',
                                objectFit: 'contain',
                                width: '50%',
                              }}
                              onError={(e) => {
                                e.currentTarget.src = defaultImg
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </Slider>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Banner with Toggle Effect */}
          <div
            className="col-lg-3 d-flex"
            style={{ position: 'relative', overflow: 'hidden' }}
            onMouseEnter={() => setHoveredBanner(1)}
            onMouseLeave={() => setHoveredBanner(null)}
          >
            <div
              className="collection-banner-main w-100 border"
              style={{
                position: 'relative',
                overflow: 'hidden',
                minHeight: '450px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                className="collection-img bg-size"
                style={{
                  backgroundImage: `url(${slide1?.image})`,
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundColor: '#ffff',
                  backgroundPosition: 'center center',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  zIndex: 1,
                }}
              />

              {/* Toggle Overlay */}
              <div style={overlayStyle(hoveredBanner === 1)}>
                {/* Toggle Content in Middle */}
                <div style={contentStyle(hoveredBanner === 1)}>
                  <div className="collection-banner-contain">
                    <div>
                      {renderTitle(slide1?.title)}
                      <div className="shop mt-3">
                        <a href={slide1?.url} className="btn btn-solid btn-sm">
                          shop now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hot_Deals

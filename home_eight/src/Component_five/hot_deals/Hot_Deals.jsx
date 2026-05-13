import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './download.jfif'
import { Link, useNavigate } from 'react-router-dom'

const Hot_Deals = () => {
  const [products, setProducts] = useState([])
  const [newProducts, setNewProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [hoveredProductId, setHoveredProductId] = useState(null)

  const navigate = useNavigate()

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

  //cart and wishlist
  const handleAddToCart = async (product) => {
    try {
      const token = localStorage.getItem('token')

      if (!token) {
        alert('Please login first')
        return
      }

      const stock = Number(product.quantity || 0)

      if (stock <= 0) {
        alert('Out of stock')
        return
      }

      const res = await fetch('http://localhost:2600/api/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productid: product.productid,
          quantity: 1,
          unit_price: product.mrp_price,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        alert('Added to cart ✅')
        fetchCart()

        // ✅ update UI instantly
        setProductData((prev) =>
          prev.map((p) =>
            p.productid === product.productid
              ? {
                  ...p,
                  quantity: Math.max(Number(p.quantity || 0) - 1, 0),
                }
              : p,
          ),
        )
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.error(err)
    }
  }

  const refreshProducts = async () => {
    await fetchProducts()
  }

  //wishlist code
  const handleAddToWishlist = async (product) => {
    try {
      const token = localStorage.getItem('token')

      const res = await fetch(
        'http://localhost:2600/api/wishlist/addwishlist',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }), // optional login
          },
          body: JSON.stringify({
            productid: product.productid,
            product_desc_id: product.product_desc_id || product.id,
            quantity: 1,
            unit_price: product.price,
          }),
        },
      )

      window.dispatchEvent(new Event('wishlistUpdated'))
      const data = await res.json()

      if (data.success) {
        alert('Added to wishlist ❤️')
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.error(err)
    }
  }

  //cart and wishlist end

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/deals')
        const data = await res.json()
        const shuffled = [...data.data].sort(() => 0.5 - Math.random())
        const limitedProducts = shuffled.slice(0, 8)
        setProducts(limitedProducts)

        // Data fetch hone ke baad hi state set hogi
        if (limitedProducts.length > 0) {
          setSelectedProduct(limitedProducts[0])
        }
      } catch (err) {
        console.error('Error fetching special products:', err)
      }
    }
    fetchProducts()
  }, [])

  useEffect(() => {
    const fetchNewProducts = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/newProduct')
        const data = await res.json()

        if (data.success && data.data.length > 0) {
          const shuffled = [...data.data].sort(() => 0.5 - Math.random())
          const limitedProducts = shuffled.slice(0, 8)
          setNewProducts(limitedProducts)
        }
      } catch (err) {
        console.error('Error fetching new products:', err)
      }
    }

    fetchNewProducts()
  }, [])

  // Agar data load nahi hua, toh spinner ya null return karein
  // Yeh guard error ko rok dega
  if (!selectedProduct) {
    return <div className="text-center p-5">Loading...</div>
  }

  const leftSliderSettings = {
    dots: false,
    infinite: true,
    vertical: true,
    verticalSwiping: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
  }

  const rightSliderSettings = {
    dots: false,
    infinite: true,
    vertical: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3500,
  }

  return (
    <section className="hot-deal section-big-pb-space p-2 bg-white">
      <style>{`
        .icon-list {
          display: flex;
          gap: 15px;
          align-items: center;
          height: 100%;
          animation: fadeIn 0.3s ease;
        }
        .icon-list i {
          cursor: pointer;
          font-size: 16px;
          transition: transform 0.2s;
        }
        .icon-list i:hover { transform: scale(1.2); }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="container-fluid">
        <div className="title3 b-g-white text-left w-auto">
          <h4>today's hot deal</h4>
        </div>
        <div className="row align-items-stretch">
          {/* LEFT SIDE (Main Product) */}
          <div className="col-lg-9 d-flex">
            <div
              className="row align-items-center p-1 w-100 h-100"
              style={{ background: '#f2f2f2', margin: 0 }}
            >
              <div className="col-lg-6 text-center pe-4">
                {/* Yahan image1 access safe hai kyunki upar guard laga hai */}
                <img
                  src={selectedProduct.image1 || defaultImg}
                  alt={selectedProduct.title}
                  className="img-fluid"
                  style={{ height: '450px', objectFit: 'contain' }}
                  onError={(e) => {
                    e.currentTarget.src = defaultImg
                  }}
                />
              </div>

              <div className="col-lg-4 d-flex align-items-center">
                <div
                  className="w-100 text-start "
                  style={{
                    textAlign: isMobile ? 'center' : 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isMobile ? 'center' : 'flex-start',
                  }}
                >
                  <h3
                    className="mb-3"
                    style={{
                      color: '#444',
                      fontWeight: '700',
                      fontSize: isMobile ? '30px' : ' ',
                    }}
                  >
                    {selectedProduct.item_name.split(' ').slice(0, 2).join(' ')}
                  </h3>
                  <ul
                    className="rating d-flex ps-0 mb-2"
                    style={{ listStyle: 'none' }}
                  >
                    {[...Array(5)].map((_, i) => (
                      <li key={i}>
                        <i
                          className={`fa ${i < 4 ? 'fa-star' : 'fa-star-o'} text-warning`}
                        ></i>
                      </li>
                    ))}
                  </ul>
                  <div
                    className="mb-1"
                    dangerouslySetInnerHTML={{
                      __html: selectedProduct.product_description,
                    }}
                    style={{
                      fontSize: isMobile ? '20px' : ' ',
                    }}
                  />{' '}
                  <div>
                    <h6
                      style={{
                        color: '#444',
                        fontWeight: '700',
                        // fontSize: '16px',
                        lineHeight: '1',
                        marginBottom: '18px',
                        paddingTop: '10px',

                        fontSize: isMobile ? '20px' : '16px',
                      }}
                    >
                      ₹{selectedProduct.mrp_price}{' '}
                      <span
                        style={{
                          color: '#C2C2C2',
                          fontWeight: '700',
                          fontSize: isMobile ? '20px' : '16px',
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
                  <Link
                    className="btn btn-normal btn-md mt-2"
                    to={`/deals/${selectedProduct.productid}`}
                    // className="btn btn-solid btn-sm"
                  >
                    {' '}
                    Shop Now
                  </Link>
                </div>
              </div>

              <div className="col-lg-2 d-flex justify-content-center">
                <div
                  className="hot-deal-slider-wrapper"
                  style={{ height: '400px', width: '120px' }}
                >
                  <Slider {...leftSliderSettings}>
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
                              width: '80px',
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

          {/* RIGHT SIDE (New Products) */}
          <div className="col-lg-3 d-flex">
            <div
              className="slide-1-section no-arrow w-100 h-100 p-3 border"
              style={{
                backgroundColor: '#f2f2f2',
              }}
            >
              <div className="media-heading mb-3">
                <h5
                  style={{
                    fontSize: '17px',
                    textTransform: 'uppercase',
                    lineHeight: '1',
                    letterSpacing: '0.5px',
                    fontFamily: "'PT Sans', sans-serif",
                    color: '#444444',
                  }}
                >
                  New Products
                </h5>
              </div>

              <Slider {...rightSliderSettings}>
                {newProducts.map((item, index) => (
                  <div
                    key={item.id || item.productid}
                    className="media-banner-box mb-3"
                    onMouseEnter={() => setHoveredProductId(item.productid)}
                    onMouseLeave={() => setHoveredProductId(null)}
                  >
                    <div
                      className="media d-flex align-items-center mt-4 border p-2"
                      style={{ minHeight: '80px' }}
                    >
                      <a href="#">
                        <img
                          src={item.image1 || defaultImg}
                          className="img-fluid border"
                          alt={item.item_name}
                          style={{
                            width: '70px',
                            height: '70px',
                            objectFit: 'contain',
                          }}
                        />
                      </a>

                      <div className="media-body ms-3 w-100">
                        {hoveredProductId === item.productid ? (
                          <div className="icon-list">
                            <i
                              className="fa fa-shopping-cart"
                              title="Add to Cart"
                              onClick={() => handleAddToCart(item)}
                              disabled={Number(item.quantity || 0) <= 0}
                              title={
                                Number(item.quantity || 0) <= 0
                                  ? 'Out of Stock'
                                  : 'Add to cart'
                              }
                              style={{
                                opacity:
                                  Number(item.quantity || 0) <= 0 ? 0.3 : 1,
                                cursor:
                                  Number(item.quantity || 0) <= 0
                                    ? 'not-allowed'
                                    : 'pointer',
                              }}
                            ></i>
                            <i className="fa fa-refresh" title="Compare"></i>
                            <i
                              className="fa fa-eye"
                              title="Quick View"
                              onClick={() =>
                                navigate(`/newProduct/${item.productid}`)
                              }
                            ></i>
                            <i
                              className="fa fa-heart-o"
                              title="Wishlist"
                              onClick={() => handleAddToWishlist(item)}
                            ></i>
                          </div>
                        ) : (
                          <div className="product-detail">
                            <ul
                              className="rating d-flex p-0 mb-1"
                              style={{ listStyle: 'none', fontSize: '10px' }}
                            >
                              <li>
                                <i className="fa fa-star text-warning"></i>
                              </li>
                              <li>
                                <i className="fa fa-star text-warning"></i>
                              </li>
                              <li>
                                <i className="fa fa-star text-warning"></i>
                              </li>
                              <li>
                                <i className="fa fa-star text-warning"></i>
                              </li>
                              <li>
                                <i className="fa fa-star-o text-warning"></i>
                              </li>
                            </ul>
                            <p
                              className="mb-0"
                              style={{
                                // fontSize: '13px',
                                fontWeight: '500',
                                color: '#000',
                                fontSize: isMobile ? '20px' : '16px',
                              }}
                            >
                              {item?.item_name
                                ? item.item_name
                                    .split(' ')
                                    .slice(0, 2)
                                    .join(' ')
                                : 'No Name'}
                            </p>
                            <h6
                              className="mt-1"
                              style={{
                                color: '#000',
                                fontWeight: '700',
                                fontSize: isMobile ? '20px' : '16px',
                              }}
                            >
                              ₹{item.mrp_price}
                              <span
                                style={{
                                  padding: '10px',
                                  fontWeight: '100',
                                  textDecoration: 'line-through',
                                  color: '#444',
                                  fontSize: isMobile ? '20px' : '16px',
                                }}
                              >
                                ₹{item.sale_price}
                              </span>
                            </h6>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>

              <div></div>

              <div className="mt-2">
                <Link
                  to={'/newProducts'}
                  href="#"
                  style={{
                    color: 'black',
                    fontWeight: 'bold',
                    fontSize: isMobile ? '20px' : '16px',
                  }}
                >
                  View More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hot_Deals

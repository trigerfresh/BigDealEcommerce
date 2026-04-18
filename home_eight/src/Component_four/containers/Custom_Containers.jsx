import React, { useEffect, useState } from 'react'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Slider from 'react-slick'
import defaultImg from './12.jpg'
import noImage from './download_img.jfif'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

const Custom_Containers = () => {
  const [products, setProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [newProducts, setNewProducts] = useState([])
  const { fetchCart } = useCart()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/deals')
        const data = await res.json()

        const shuffled = [...data.data].sort(() => 0.5 - Math.random())

        const limitedProducts = shuffled.slice(0, 4)

        setProducts(limitedProducts)
        if (limitedProducts.length > 0) setSelectedProduct(limitedProducts[0])
      } catch (err) {
        console.error('Error fetching special products:', err)
      }
    }

    fetchProducts()
  }, [])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/newProduct')
        const data = await res.json()

        if (data.success && data.data) {
          const limited = data.data
            .filter((item) => item.image1) // 👉 only products with image
            .slice(0, 4)

          setNewProducts(limited)
        }
      } catch (err) {
        console.error(err)
      }
    }

    fetchProducts()
  }, [])

  const getImage = (img) => {
    if (!img || img === 'null' || img === '') {
      return defaultImg
    }
    return img
  }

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

  const handleAddToCart = async (product) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('Please login first')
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
        setProducts((prev) =>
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

  const thumbSettings = {
    dots: false,
    infinite: true,
    vertical: true,
    verticalSwiping: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    speed: 500,

    responsive: [
      {
        breakpoint: 768,
        settings: {
          vertical: true, // ✅ KEEP TRUE
          verticalSwiping: true, // ✅ KEEP TRUE
          slidesToShow: 3, // ✅ show 3 images
        },
      },
      {
        breakpoint: 480,
        settings: {
          vertical: true, // ✅ IMPORTANT
          verticalSwiping: true,
          slidesToShow: 3,
        },
      },
    ],
  }

  const mainSliderSettings = {
    dots: false,
    infinite: products.length > 3,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,

    vertical: true,
    verticalSwiping: true,

    responsive: [
      {
        breakpoint: 768,
        settings: {
          vertical: true,
          verticalSwiping: true,
          slidesToShow: 3,
        },
      },
    ],
  }

  return (
    <section>
      <div className="custom-container ">
        <div className="row hot-4">
          <div className="col-12 col-md-4 col-lg-3 pr-lg-0">
            <div className="media-banner banner-inverse b-g-white1 media-banner-2">
              <div className="media-banner-box">
                <div className="media-heading">
                  <h5>on sale</h5>{' '}
                </div>
              </div>

              {newProducts.map((product) => (
                <div className="media-banner-box " key={product.id}>
                  <div className="media">
                    <Link to={`/deals/${product.productid}`}>
                      <img
                        src={getImage(product.image1)}
                        className="img-fluid"
                        alt={(product.item_name || '')
                          .split(' ')
                          .slice(0, 2)
                          .join(' ')}
                        onError={(e) => {
                          e.currentTarget.src = defaultImg
                        }}
                      />
                    </Link>

                    <div className="media-body" style={{ height: '96px' }}>
                      <div className="media-contant">
                        <div className="product-detail">
                          <ul className="rating">
                            <li>
                              <i className="fa fa-star"></i>
                            </li>
                            <li>
                              <i className="fa fa-star"></i>
                            </li>
                            <li>
                              <i className="fa fa-star"></i>
                            </li>
                            <li>
                              <i className="fa fa-star"></i>
                            </li>
                            <li>
                              <i className="fa fa-star-o"></i>
                            </li>
                          </ul>

                          <Link to={`/deals/${product.productid}`}>
                            <p>
                              {(product.item_name || '')
                                .split(' ')
                                .slice(0, 2)
                                .join(' ')}
                            </p>
                          </Link>

                          <h6>₹{product.mrp_price || 0}</h6>
                          {/* </div> */}
                        </div>

                        <div className="cart-info">
                          <button
                            className="tooltip-top"
                            data-tippy-content="Add to cart"
                            onClick={() => handleAddToCart(product)}
                            disabled={Number(product.quantity || 0) <= 0}
                            title={
                              Number(product.quantity || 0) <= 0
                                ? 'Out of Stock'
                                : 'Add to cart'
                            }
                            style={{
                              opacity:
                                Number(product.quantity || 0) <= 0 ? 0.3 : 1,
                              cursor:
                                Number(product.quantity || 0) <= 0
                                  ? 'not-allowed'
                                  : 'pointer',
                            }}
                          >
                            {' '}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="feather feather-shopping-cart"
                            >
                              <circle cx="9" cy="21" r="1"></circle>
                              <circle cx="20" cy="21" r="1"></circle>
                              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                            </svg>{' '}
                          </button>{' '}
                          <a
                            onClick={() => handleAddToWishlist(product)}
                            className="add-to-wish tooltip-top"
                            data-tippy-content="Add to Wishlist"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="feather feather-heart add-to-wish"
                            >
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                          </a>{' '}
                          <Link
                            to={`/deals/${product.productid}`}
                            className="tooltip-top"
                            data-tippy-content="Quick View"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="feather feather-eye"
                            >
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                              <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                          </Link>
                          <a
                            href="#"
                            className="tooltip-top"
                            data-tippy-content="Compare"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="feather feather-refresh-cw"
                            >
                              <polyline points="23 4 23 10 17 10"></polyline>
                              <polyline points="1 20 1 14 7 14"></polyline>
                              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
                            </svg>
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-md-8 col-lg-7">
            <div className="hot-deal layout-4 hotdeal-third">
              <div className="title1 pb-0 text-left ps-5">
                <h4>today's hot deal</h4>
              </div>

              <div className="slide-1 no-arrow">
                <Slider {...mainSliderSettings}>
                  {/* SLIDE START */}
                  <div>
                    <div className="hot-deal-contain deal-abjust b-g-white1">
                      <div className="row hot-deal-subcontain align-items-center">
                        {/* MAIN IMAGE (col-lg-4) */}
                        <div className="col-lg-4 col-md-4">
                          <div className="hotdeal-right-slick">
                            <div className="img-wrraper">
                              <Link to={`/deals/${selectedProduct?.productid}`}>
                                <div
                                  className="bg-size"
                                  style={{
                                    backgroundImage: `url(${
                                      selectedProduct?.image1 ||
                                      selectedProduct?.image2 ||
                                      selectedProduct?.image3 ||
                                      noImage
                                    })`,

                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    height: '250px',
                                  }}
                                  onError={(e) => {
                                    e.currentTarget.src = noImage
                                  }}
                                ></div>
                              </Link>
                            </div>
                          </div>
                        </div>

                        {/* CONTENT (col-lg-6) */}
                        <div className="col-lg-6 col-md-6">
                          <div className="hotdeal-right-slick">
                            <Link to={`/deals/${selectedProduct?.productid}`}>
                              <h5>{selectedProduct?.item_name}</h5>
                            </Link>

                            <ul className="rating">
                              {[...Array(5)].map((_, i) => (
                                <li key={i}>
                                  <i className="fa fa-star"></i>
                                </li>
                              ))}
                            </ul>

                            <div
                              dangerouslySetInnerHTML={{
                                __html: selectedProduct?.product_description,
                              }}
                            />
                            <h6>
                              ₹{selectedProduct?.mrp_price}{' '}
                              <span>₹{selectedProduct?.mrp_price}</span>
                            </h6>

                            <div className="timer">
                              <p>EXPIRED</p>
                            </div>

                            <Link
                              to={`/deals/${selectedProduct?.productid}`}
                              className="btn btn-normal btn-md"
                            >
                              shop now
                            </Link>
                          </div>
                        </div>

                        {/* RIGHT THUMBS VERTICAL SLIDER (col-md-2) */}
                        <div className="col-md-2">
                          <div
                            className="hotdeal-right-nav"
                            style={{
                              height: '400px',
                              display: 'flex',
                              justifyContent: 'center',
                            }}
                          >
                            <div style={{ width: '120px' }}>
                              <Slider {...thumbSettings}>
                                {products.map((item, index) => {
                                  const images = [
                                    item.image1,
                                    item.image2,
                                    item.image3,
                                    item.image4,
                                  ].filter(Boolean) // null हटाएगा

                                  return images.map((img, i) => (
                                    <div className="p-1" key={index + '-' + i}>
                                      <div className="">
                                        <img
                                          src={img || noImage}
                                          className="img-fluid"
                                          style={{
                                            height: '105px',
                                            width: '100%',
                                            objectFit: 'cover',
                                            cursor: 'pointer',
                                          }}
                                          alt=""
                                          onClick={() =>
                                            setSelectedProduct(item)
                                          }
                                          onError={(e) => {
                                            e.currentTarget.src = noImage
                                          }}
                                        />
                                      </div>
                                    </div>
                                  ))
                                })}
                              </Slider>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* SLIDE END */}
                </Slider>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4 col-lg-3 pr-lg-0 ">
            <div className="media-banner banner-inverse b-g-white1  media-banner-2">
              <div className="media-banner-box">
                <div className="media-heading">
                  <h5>on sale</h5>{' '}
                </div>
              </div>

              {newProducts.map((product) => (
                <div className="media-banner-box" key={product.id}>
                  <div className="media">
                    <Link to={`/deals/${product.productid}`}>
                      <img
                        src={getImage(product.image1)}
                        className="img-fluid"
                        alt={product.title}
                        onError={(e) => {
                          e.currentTarget.src = defaultImg
                        }}
                      />
                    </Link>

                    <div className="media-body" style={{ height: '96px' }}>
                      <div className="media-contant">
                        <div className="product-detail">
                          <ul className="rating">
                            <li>
                              <i className="fa fa-star"></i>
                            </li>
                            <li>
                              <i className="fa fa-star"></i>
                            </li>
                            <li>
                              <i className="fa fa-star"></i>
                            </li>
                            <li>
                              <i className="fa fa-star"></i>
                            </li>
                            <li>
                              <i className="fa fa-star-o"></i>
                            </li>
                          </ul>

                          <a href="#">
                            <p>
                              {(product.item_name || '')
                                .split(' ')
                                .slice(0, 2)
                                .join(' ')}
                            </p>
                          </a>

                          <h6>₹{product.mrp_price || 0}</h6>
                        </div>
                        <div className="cart-info">
                          <button
                            className="tooltip-top"
                            data-tippy-content="Add to cart"
                            onClick={() => handleAddToCart(product)}
                            disabled={Number(product.quantity || 0) <= 0}
                            title={
                              Number(product.quantity || 0) <= 0
                                ? 'Out of Stock'
                                : 'Add to cart'
                            }
                            style={{
                              opacity:
                                Number(product.quantity || 0) <= 0 ? 0.3 : 1,
                              cursor:
                                Number(product.quantity || 0) <= 0
                                  ? 'not-allowed'
                                  : 'pointer',
                            }}
                          >
                            {' '}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="feather feather-shopping-cart"
                            >
                              <circle cx="9" cy="21" r="1"></circle>
                              <circle cx="20" cy="21" r="1"></circle>
                              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                            </svg>{' '}
                          </button>{' '}
                          <a
                            onClick={() => handleAddToWishlist(product)}
                            className="add-to-wish tooltip-top"
                            data-tippy-content="Add to Wishlist"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="feather feather-heart add-to-wish"
                            >
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                          </a>{' '}
                          <Link
                            to={`/deals/${product.productid}`}
                            className="tooltip-top"
                            data-tippy-content="Quick View"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="feather feather-eye"
                            >
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                              <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                          </Link>{' '}
                          <a
                            href="#"
                            className="tooltip-top"
                            data-tippy-content="Compare"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="feather feather-refresh-cw"
                            >
                              <polyline points="23 4 23 10 17 10"></polyline>
                              <polyline points="1 20 1 14 7 14"></polyline>
                              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
                            </svg>
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Custom_Containers

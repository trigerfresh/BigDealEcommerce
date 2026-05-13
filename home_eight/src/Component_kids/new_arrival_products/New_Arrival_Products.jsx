import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import fallbackImg from './download.jfif'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

const Special_Products = () => {
  const [products, setProducts] = useState([])
  const [hoveredCard, setHoveredCard] = useState(null)
  const [hoverBtn, setHoverBtn] = useState(null)
  const [activeImage, setActiveImage] = useState({})
  const { fetchCart } = useCart()

  const navigate = useNavigate()

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(5)

  const location = useLocation()
  const sliderRef = useRef(null)

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 1
    if (width < 768) return 2
    if (width < 992) return 3
    return 4
  }

  useEffect(() => {
    const handleResize = () => {
      setSlidesToShow(getSlides())
    }

    handleResize() // initial
    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setSlidesToShow(getSlides()) // 🔥 FORCE CORRECT VALUE
      setSliderKey((prev) => prev + 1)

      if (sliderRef.current) {
        sliderRef.current.slickGoTo(0, true)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [location.pathname])

  useEffect(() => {
    fetch('http://localhost:2600/api/newProduct')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.data)

        const initialImages = {}
        data.data.forEach((p) => {
          initialImages[p.id] = p.image1 || fallbackImg
        })

        setActiveImage(initialImages)
      })
      .catch((err) => console.error(err))
  }, [])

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

  const handleAddToWishlist = async (product) => {
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(
        'http://localhost:2600/api/wishlist/addwishlist',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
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

  const settings = {
    dots: false,
    arrows: false,
    infinite: products.length > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow, // 🔥 FIXED
    slidesToScroll: 1,
  }

  const getImage = (img) => {
    return img ? img : fallbackImg
  }

  return (
    <>
      <div className="title8 section-big-my-space">
        <h4
          style={{
            fontFamily: '"Balsamiq Sans", cursive',
          }}
        >
          New Arrival Product
        </h4>
      </div>

      <section>
        <div
          style={{
            maxWidth: '1500px',
            margin: '0 auto',
            padding: '0 10px',
          }}
        >
          <Slider key={sliderKey} ref={sliderRef} {...settings}>
            {products.map((item, index) => (
              <div
                key={index}
                // style={{ boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)' }}
              >
                <div
                  style={{
                    margin: '10px',
                    padding: '15px',
                    background: '#fff',
                    // boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)',
                  }}
                  className="border"
                >
                  {/* IMAGE */}
                  <div
                    style={{ position: 'relative', overflow: 'hidden' }}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <Link to={`/newProduct/${item.productid}`}>
                      <img
                        src={getImage(activeImage[index])}
                        alt={item.item_name}
                        onError={(e) => {
                          e.target.src = fallbackImg
                        }}
                        style={{
                          width: '100%',
                          height: '250px', // ✅ fixed height
                          objectFit: 'cover', // or 'cover'
                          display: 'block',
                          boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)',
                        }}
                        className="border"
                      />
                    </Link>
                    <div
                      style={{
                        position: 'absolute',
                        right: '0',
                        bottom: '0',
                        display: 'flex',
                        flexDirection: 'column',
                        opacity: hoveredCard === index ? 1 : 0,
                        transition: '0.3s',
                      }}
                    >
                      {['eye', 'heart'].map((icon, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            if (icon === 'heart') {
                              handleAddToWishlist(item)
                            } else if (icon === 'eye') {
                              navigate(`/newProduct/${item.productid}`)
                            } else if (icon === 'retweet') {
                              console.log('Compare clicked') // ya future logic
                            }
                          }}
                          style={{
                            width: '55px',
                            height: '45px',
                            background: '#fff',
                            border: '1px solid #eee',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <i className={`fa fa-${icon}`}></i>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* PRODUCT DETAILS */}
                  <div style={{ textAlign: 'center', marginTop: '15px' }}>
                    {/* COLOR DOTS */}
                    <div style={{ marginBottom: '6px' }}>
                      <span
                        style={dot('#ffc107')}
                        onClick={() =>
                          setActiveImage((prev) => ({
                            ...prev,
                            [index]: getImage(item.image1),
                          }))
                        }
                      />

                      <span
                        style={dot('#000')}
                        onClick={() =>
                          setActiveImage((prev) => ({
                            ...prev,
                            [index]: getImage(item.image2),
                          }))
                        }
                      />

                      <span
                        style={dot('#dc3545')}
                        onClick={() =>
                          setActiveImage((prev) => ({
                            ...prev,
                            [index]: getImage(item.image3),
                          }))
                        }
                      />

                      <span
                        style={dot('#007bff')}
                        onClick={() =>
                          setActiveImage((prev) => ({
                            ...prev,
                            [index]: getImage(item.image4),
                          }))
                        }
                      />
                    </div>

                    <h6
                      style={{
                        margin: '5px 0',
                        color: '#000',
                        fontWeight: 'bold',
                        fontFamily: '"Balsamiq Sans", cursive',
                        fontSize: window.innerWidth < 576 ? '16px' : ' ',
                      }}
                    >
                      {(item.item_name || '').split(' ').slice(0, 2).join(' ')}
                    </h6>

                    <h4
                      style={{
                        color: '#35a7b1',
                        margin: '5px 0',
                        fontFamily: '"Balsamiq Sans", cursive',
                      }}
                    >
                      ₹{item.mrp_price}
                      <span
                        style={{
                          textDecoration: 'line-through',
                          color: 'black',
                          marginLeft: '8px',
                          fontSize: '14px',
                          fontFamily: '"Balsamiq Sans", cursive',
                        }}
                      >
                        ₹{item.sale_price}
                      </span>
                    </h4>

                    {/* ADD TO CART */}
                    <button
                      onMouseEnter={() => setHoverBtn(index)}
                      onMouseLeave={() => setHoverBtn(null)}
                      onClick={() => handleAddToCart(item)}
                      disabled={Number(item.quantity || 0) <= 0}
                      title={
                        Number(item.quantity || 0) <= 0
                          ? 'Out of Stock'
                          : 'Add to cart'
                      }
                      style={buttonStyle(
                        '#35a7b1',
                        hoverBtn === index,
                        Number(item.quantity || 0) <= 0,
                      )}
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>
    </>
  )
}

const dot = (color) => ({
  height: '8px',
  width: '8px',
  borderRadius: '50%',
  display: 'inline-block',
  margin: '0 3px',
  background: color,
  cursor: 'pointer',
})

const buttonStyle = (
  color = '#35a7b1',
  isHover = false,
  isDisabled = false,
) => ({
  border: `1px solid ${color}`,
  background: isHover ? 'transparent' : color,
  color: isHover ? color : '#ffffff',
  padding: '10px 20px',
  lineHeight: 1,
  fontWeight: 600,
  borderRadius: '5px',
  marginTop: '10px',
  transition: 'all 0.5s ease',
  letterSpacing: '0.05em',
  cursor: isDisabled ? 'not-allowed' : 'pointer',
  opacity: isDisabled ? 0.3 : 1,
  fontFamily: '"Balsamiq Sans", cursive',
})

export default Special_Products

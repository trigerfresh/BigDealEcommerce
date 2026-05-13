import { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'
import defaultImg from './2.jpg'
import { useCart } from '../../context/CartContext'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Deals = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { fetchCart } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const sliderRef = useRef(null)

  const [sliderKey, setSliderKey] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(2)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/deals')

        if (!res.ok) {
          throw new Error('Failed to fetch products.')
        }

        const data = await res.json()
        setProducts(data.data)
      } catch (err) {
        console.error('Error fetching data : ', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const handleAddToCart = async (product) => {
    try {
      const token = localStorage.getItem('token')

      if (!token) {
        alert('Please login first')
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
          unit_price: product.sale_price,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        alert('Added to cart ✅')
        fetchCart()
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.error(err)
    }
  }

  const getSlides = () => {
    const width = window.innerWidth

    if (width < 576) return 1
    if (width < 768) return 1
    if (width < 992) return 2
    return 2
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

  const settings = {
    dots: false,
    arrows: false,
    infinite: products.length > slidesToShow,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
  }

  if (loading) {
    return <p style={{ textAlign: 'center' }}>Loading products...</p>
  }

  const handleProductClick = (id) => {
    console.log('Navigating to: ', `/deals/${id}`) // Updated route
    navigate(`/deals/${id}`) // Correct route for Deal Product Info page
  }

  return (
    <>
      <div className="title8 section-mb-space ">
        <h4 style={{ fontFamily: "'PT Sans', sans-serif" }}>deal of the day</h4>
      </div>

      <section className="hotdeal-second section-big-mb-space">
        <div className="container-fluid">
          <div className="row hotdeal-block2">
            <div className="col-12">
              {/* SAME CLASS NAME — just now it's a real slider */}
              <Slider
                key={sliderKey}
                ref={sliderRef}
                {...settings}
                className="hotdeal-slide3 no-arrow"
              >
                {/* ITEM 1 */}
                {products.map((product) => (
                  <div>
                    <div className="hotdeal-box">
                      <div className="img-wrapper ">
                        <Link
                          to={`/deals/${product.productid}`}
                          key={product.productid}
                          className="bg-size border p-2"
                          style={{
                            backgroundImage: `url(${product.image1 || defaultImg})`,
                            backgroundSize: 'contain',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'center center',
                            display: 'block',
                          }}
                        >
                          <img
                            src={product.image1 || defaultImg}
                            alt="hot-deal"
                            className="img-fluid bg-img "
                            style={{ display: 'none' }}
                            onError={(e) => {
                              e.currentTarget.src = defaultImg // fallback if image fails to load
                            }}
                          />
                        </Link>
                      </div>
                      <div className="hotdeal-contain">
                        <div>
                          <Link
                            to={`/deals/${product.productid}`}
                            key={product.productid}
                          >
                            <h3
                              style={{
                                fontFamily: "'PT Sans', sans-serif",
                                // fontSize: window.innerWidth < 992 ? '30px' : '',
                              }}
                            >
                              {product.item_name
                                .split(' ')
                                .slice(0, 2)
                                .join(' ')}
                            </h3>
                            <h5
                              style={{
                                fontFamily: "'PT Sans', sans-serif",
                                // fontSize: window.innerWidth < 992 ? '30px' : '',
                              }}
                            >
                              {product.mrp_price}{' '}
                              <span className="price">
                                ₹{product.sale_price}
                              </span>
                            </h5>
                            <p
                              style={{
                                fontFamily: "'PT Sans', sans-serif",
                                color: '#777',
                                // fontSize: window.innerWidth < 992 ? '30px' : '',
                              }}
                            >
                              {/* <div
                                dangerouslySetInnerHTML={{
                                  __html: product.product_description
                                    .split(' ')
                                    .slice(0, 2)
                                    .join(' '),
                                }}
                              /> */}
                            </p>
                          </Link>
                          <button
                            className="btn btn-solid btn-sm add-cartnoty"
                            onClick={() => handleAddToCart(product)}
                            style={{
                              fontFamily: "'PT Sans', sans-serif",
                              // fontSize: window.innerWidth < 992 ? '30px' : '',
                            }}
                          >
                            add to cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Deals

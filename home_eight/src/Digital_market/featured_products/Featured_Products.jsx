import React, { useState, useEffect } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Featured_Products = () => {
  const [featureProducts, setFeatureProducts] = useState([])

  // Slider configuration settings
  const settings = {
    arrows: false,
    dots: false,
    infinite: featureProducts.length > 9, // Data hone par hi infinite chale
    speed: 500,
    slidesToShow: 9,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1366,
        settings: { slidesToShow: 7 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 5 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 2 },
      },
    ],
  }

  // API se data fetch karne ke liye useEffect
  useEffect(() => {
    fetch('http://localhost:2600/api/featured')
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          // Hum sirf wo products filter kar rahe hain jinme image1 available ho
          const productsWithImages = json.data.filter(
            (item) => item.image1 !== null,
          )
          setFeatureProducts(productsWithImages)
        }
      })
      .catch((err) => console.error('Error fetching featured products:', err))
  }, [])

  return (
    <>
      <div className="title7 section-big-pt-space ">
        <h3>features product</h3>
        <div className="line"></div>
      </div>

      <section className="key-feature b-g-white">
        <div className="container">
          <div className="row">
            <div className="col-12 pr-0">
              <div className="feature-slide no-arrow mb--5">
                {featureProducts.length > 0 ? (
                  <Slider {...settings}>
                    {featureProducts.map((item) => (
                      <div key={item.id}>
                        <div
                          style={{
                            width: '100%',
                            display: 'inline-block',
                          }}
                        >
                          <div
                            className="key-feature-contain"
                            style={{
                              boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)',
                              padding: '5px',
                            }}
                          >
                            <img
                              src={item.image1} // API se aane wali image1 use kar rahe hain
                              alt={item.title}
                              className="img-fluid"
                              style={{ height: '80px', objectFit: 'cover' }} // UI consistency ke liye
                              onError={(e) => {
                                e.target.src =
                                  '../assets/images/marketplace/key-feature/1.jpg' // Fallback image agar URL kaam na kare
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </Slider>
                ) : (
                  <div className="text-center">Loading products...</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Featured_Products

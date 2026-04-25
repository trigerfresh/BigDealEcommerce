import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import { Link } from 'react-router-dom'
// import defaultImg from './2.jpg'

const Services = () => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/categories')
        const data = await res.json()
        setCategories(data.data)
      } catch (err) {
        console.error('Error fetching categories', err)
      }
    }
    fetchCategories()
  }, [])

  const settings = {
    arrows: false,
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
    ],
  }

  return (
    <section className="category2 section-py-space">
      <div className="title4 ">
        <h4 style={{ fontFamily: '"PT Sans", sans-serif' }}>
          our <span>services</span>
        </h4>
      </div>
      <div className="custom-container">
        <div className="row">
          <div className="col-12 pr-0">
            <div className="category-slide6 no-arrow">
              <Slider {...settings}>
                {categories.map((cat) => (
                  <div className="px-2" key={cat.id}>
                    <a href="#">
                      <div
                        className="category-box"
                        style={{
                          height: '150px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          textAlign: 'center',
                          boxShadow: 'rgba(149, 157, 165, 0.1) 0px 2px 2px',
                          marginBottom: '2px',
                        }}
                      >
                        <div>
                          <Link
                            to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                          >
                            <div
                              className="icon-wrapper"
                              style={{
                                height: '70px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <img
                                src={cat.image}
                                alt={cat.primary_categories_name}
                                style={{
                                  width: '60px',
                                  height: '60px',
                                  objectFit: 'contain',
                                  borderRadius: '30px',
                                  border: '1px solid #444444',
                                  // padding: '5px',
                                }}
                              />
                            </div>

                            <div className="category-details">
                              <h6
                                style={{
                                  marginTop: '8px',
                                  fontSize: '17px',
                                  fontWeight: '700',
                                  fontFamily: '"PT Sans", sans-serif',
                                  textTransform: 'capitalize',
                                }}
                              >
                                {cat.primary_categories_name}
                              </h6>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </a>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services

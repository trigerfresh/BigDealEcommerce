import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './cat_1.jpg'
import { Link } from 'react-router-dom'

const Category = () => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('http://localhost:2600/api/categories')
        const data = await res.json()
        setCategories(data.data)
      } catch (err) {
        console.error('Error fetching categories:', err)
      }
    }
    fetchCategories()
  }, [])

  const settings = {
    arrows: false,
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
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
    <section className="category2 section-pt-space">
      <div className="custom-container">
        <div className="row">
          <div className="col-12 pr-0">
            <div className="category-slide6 no-arrow">
              <Slider {...settings}>
                {categories.map((cat) => (
                  <div key={cat.id} className="slick-slide">
                    <div
                      style={{
                        width: '100%',
                        display: 'inline-block',
                        padding: '0 5px',
                      }}
                    >
                      <Link
                        to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                        style={{ textDecoration: 'none' }}
                      >
                        <div
                          className="category-box"
                          style={{
                            /* Fix: Uniform height and alignment */
                            height: '160px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            textAlign: 'center',
                            // border: '1px solid #f9f9f9',
                            backgroundColor: '#fff',
                            boxShadow: 'rgba(149, 157, 165, 0.2) 0px 1px 1px',
                          }}
                        >
                          <div>
                            <div className="icon-wrapper">
                              <img
                                src={cat.image}
                                alt={cat.name}
                                style={{
                                  width: '128px',
                                  height: '100px',
                                  objectFit: 'cover',
                                  marginBottom: '15px',
                                }}
                                className="border"
                              />
                            </div>
                            <div className="category-details">
                              <h6
                                style={{
                                  margin: 0,
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  fontWeight: '600',
                                  fontSize: '14px',
                                  marginTop: '20px',
                                  lineHeight: '1',
                                  textTransform: 'uppercase',
                                  transition: 'all 0.5s ease',
                                  WebkitTransition: 'all 0.5s ease',
                                }}
                              >
                                {cat.primary_categories_name}
                              </h6>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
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

export default Category

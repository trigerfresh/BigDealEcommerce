import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import { Link } from 'react-router-dom'
import download from './download.jfif'

// Import slick css in your index.js or here
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import axios from 'axios'

const Services = () => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:2600/api/categories')
        setCategories(response.data.data)
      } catch (err) {
        console.error('Error fetching categories : ', err)
      }
    }
    fetchCategories()
  }, [])

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false, // Set to false to match the clean look in your screenshots
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 },
      },
    ],
  }

  return (
    <section
      className="services1 section-py-space"
      style={{ backgroundColor: '#fff', borderTop: '1px solid #f1f1f1' }}
    >
      <div className="custom-container">
        <div className="row">
          <div className="col-12">
            <div className="services-slide4">
              <Slider {...settings}>
                {categories.map((item, index) => (
                  <div key={index}>
                    <div
                      className="border m-1"
                      style={{
                        padding: '30px 15px',
                        borderRight:
                          index !== categories.length - 1
                            ? '1px solid #f1f1f1'
                            : 'none',
                        borderRadius: '10px',
                      }}
                    >
                      <Link
                        to={`/category/${encodeURIComponent(item.primary_categories_name)}`}
                      >
                        <div
                          className="media "
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <div
                            className="icon-wrapper border"
                            style={{ marginRight: '20px' }}
                          >
                            <img
                              src={item.image || download}
                              alt={item.primary_categories_name}
                              style={{
                                width: '40px',
                                height: '30px',
                                objectFit: 'cover',
                                flexShrink: 0,
                              }}
                              onError={(e) => {
                                e.currentTarget.src = download
                              }}
                            />
                          </div>
                          <div className="media-body">
                            <h4
                              style={{
                                fontSize: '16px',
                                fontWeight: '700',
                                color: '#777',
                                margin: '0 0 2px 0',
                              }}
                            >
                              {item.primary_categories_name}
                            </h4>
                            <p
                              style={{
                                fontSize: '14px',
                                color: '#888',
                                margin: 0,
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {item.desc}
                            </p>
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

export default Services

import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import axios from 'axios'
import defaultImg from './cat_1.jpg'
import { Link } from 'react-router-dom'

const Services = () => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:2600/api/categories')
        setCategories(response.data.data)
      } catch (err) {
        console.log('Error fetching categories: ', err)
      }
    }
    fetchCategories()
  }, [])

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 576, settings: { slidesToShow: 2 } },
    ],
  }

  return (
    <section className="category2 section-mt-space pb-1">
      <div className="custom-container">
        <div className="row">
          <div className="col-12 pr-0">
            <Slider {...settings} className="category-slide6 no-arrow ">
              {categories.map((cat) => (
                <div key={cat.id}>
                  <Link
                    to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                  >
                    <div
                      className="category-box border"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '10px',
                        height: '120px', // adjust height as needed
                        textAlign: 'center',
                        background: '#fff',
                        borderRadius: '8px',
                        boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',
                      }}
                    >
                      <div
                        className="icon-wrapper"
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          marginBottom: '5px',
                        }}
                      >
                        <img
                          src={cat.image}
                          alt={cat.name}
                          style={{
                            width: '40px',
                            height: '40px',
                            objectFit: 'cover',
                            borderRadius: '50%', // optional for round images
                            border: '1px solid #777',
                          }}
                          onError={(e) => {
                            e.currentTarget.src = defaultImg
                          }}
                        />
                      </div>
                      <div className="category-details">
                        <h6
                          style={{
                            fontSize: '12px',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            margin: 0,
                          }}
                        >
                          {cat.primary_categories_name}
                        </h6>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services

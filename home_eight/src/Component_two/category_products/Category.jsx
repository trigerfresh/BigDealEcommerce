import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import axios from 'axios'
import defaultImg from './download.jfif'
import { Link } from 'react-router-dom'

const Category = () => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:2600/api/categories')
        setCategories(response.data.data) // ✅ correct
      } catch (err) {
        console.error('Error while fetching categories : ', err)
      }
    }
    fetchCategories()
  }, [])

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 4 },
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

  return (
    <section className="rounded-category">
      <div className="container">
        <div className="row">
          <div className="col">
            <Slider {...settings}>
              {Array.isArray(categories) &&
                categories.map((cat) => (
                  <div key={cat.id || cat._id}>
                    <div className="category-contain">
                      <div className="img-wrapper">
                        <div
                          style={{ display: 'flex', justifyContent: 'center' }}
                        >
                          <Link
                            to={`/category/${encodeURIComponent(cat?.primary_categories_name)}`}
                          >
                            <img
                              src={cat.image || defaultImg}
                              alt={cat.primary_categories_name}
                              className="img-fluid"
                              style={{
                                width: '100px', // control size properly
                                height: '100px',
                                objectFit: 'cover',
                              }}
                              onError={(e) => {
                                e.currentTarget.src = defaultImg
                              }}
                            />
                          </Link>
                        </div>
                      </div>
                      <Link
                        to={`/category/${encodeURIComponent(cat?.primary_categories_name)}`}
                        className="btn-rounded"
                      >
                        {cat.primary_categories_name}
                      </Link>
                    </div>
                  </div>
                ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Category

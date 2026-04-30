import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import { Link } from 'react-router-dom'

const SaleBanner = () => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:2600/api/categories')
        setCategories(response.data.data)
      } catch (err) {
        console.error('Error fetching categories:', err)
      }
    }
    fetchCategories()
  }, [])

  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  }

  return (
    <>
      <div className="title8 section-big-pt-space">
        <h4 style={{ fontFamily: "'PT Sans', sans-serif" }}>our category</h4>
      </div>

      <section className="category4 section-big-pb-space">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 pr-0">
              {/* SAME CLASS - CSS untouched */}
              <Slider {...settings} className="category-slide5two no-arrow">
                {categories.map((cat) => (
                  <div key={cat.id}>
                    <div
                      className="category-box"
                      style={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <a href="#">
                        <img
                          src={
                            cat.image && !cat.image.includes('null')
                              ? cat.image
                              : '../assets/images/mega-store/category/1.jpg'
                          }
                          alt={cat.primary_categories_name}
                          className="img-fluid border p-2"
                          style={{ height: '200px' }}
                        />
                      </a>

                      <div className="category-detail">
                        {/* CATEGORY NAME */}
                        <h2 style={{ fontFamily: "'PT Sans', sans-serif" }}>
                          {cat.primary_categories_name}
                        </h2>

                        {/* SUB ITEMS (agar backend me ho to) */}
                        <ul style={{ fontFamily: "'PT Sans', sans-serif" }}>
                          {(cat.subcategories || [])
                            .slice(0, 3)
                            .map((sub, i) => (
                              <li key={i}>{sub.name}</li>
                            ))}
                        </ul>

                        <Link
                          to={`/category/${encodeURIComponent(
                            cat.primary_categories_name,
                          )}`}
                          className="btn btn-rounded btn-md btn-block"
                        >
                          shop now
                        </Link>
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

export default SaleBanner

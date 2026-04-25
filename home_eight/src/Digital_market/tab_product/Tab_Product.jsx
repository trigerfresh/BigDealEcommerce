import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import defaultImg from './2.jpg'
import { Link } from 'react-router-dom'

const Tab_Product = () => {
  const [categories, setCategories] = useState([])
  const [activeCategoryId, setActiveCategoryId] = useState(null)

  const tabSliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 2,
    arrows: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  }

  const categoryDisplaySettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  }

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:2600/api/categories')

        const apiData = response.data?.data || response.data || []

        const fixedData = apiData.map((cat) => {
          // replace only backslashes
          let cleanImage = cat.image?.replace(/\\/g, '/') || ''

          // fallback only if empty
          if (!cleanImage) {
            cleanImage = 'http://localhost:4000/assets/img/no-image.png'
          }

          return {
            ...cat,
            id: cat.id || cat._id,
            image: cleanImage,
          }
        })

        setCategories(fixedData)

        if (fixedData.length > 0) {
          setActiveCategoryId(fixedData[0].id?.toString())
        }
      } catch (err) {
        console.error('Error fetching categories:', err)
      }
    }

    fetchCategories()
  }, [])

  // ✅ selected category
  const selectedCategory = categories.find(
    (cat) => cat.id?.toString() === activeCategoryId?.toString(),
  )

  return (
    <>
      {/* CATEGORY TABS */}
      <section className="section-big-py-space b-g-white ">
        <div className="tab-product-main tab-four">
          <div className="tab-prodcut-contain">
            <div className="custom-container">
              {/* FIRST 4 (NORMAL UI) */}

              <ul
                className="tabs tab-title"
                style={{ boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)' }}
              >
                <Slider {...tabSliderSettings}>
                  {categories.map((cat) => {
                    const catId = cat.id?.toString()

                    return (
                      <li
                        key={catId}
                        className={activeCategoryId === catId ? 'current' : ''}
                      >
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault()
                            setActiveCategoryId(catId)
                          }}
                          style={{ margin: '30px 30px' }}
                        >
                          {cat.primary_categories_name}
                        </a>
                      </li>
                    )
                  })}
                </Slider>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE DISPLAY */}
      <section className="our-gallery b-g-white section-big-pb-space">
        <div className="custom-container text-center">
          {selectedCategory ? (
            <Slider
              key={activeCategoryId}
              {...categoryDisplaySettings}
              slidesToShow={4} // 👈 important
            >
              <div>
                <div
                  className="digipro-box"
                  style={{ boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)' }}
                >
                  <div className="img-wrraper">
                    <Link
                      to={`/category/${encodeURIComponent(selectedCategory?.primary_categories_name)}`}
                    >
                      <img
                        src={selectedCategory.image || defaultImg}
                        alt={selectedCategory.primary_categories_name}
                        className="img-fluid"
                        style={{
                          maxHeight: '300px',
                          objectFit: 'contain',
                        }}
                        onError={(e) => {
                          e.target.src = defaultImg
                        }}
                      />
                    </Link>
                  </div>

                  <div className="product-detail">
                    <Link
                      to={`/category/${encodeURIComponent(selectedCategory?.primary_categories_name)}`}
                    >
                      <h4>{selectedCategory.primary_categories_name}</h4>
                    </Link>
                    {/* <h5>by PixelStrap in Shopping</h5> */}

                    <div className="sale-box">
                      <div className="rating-box">
                        <ul>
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
                        <h4 className="price">$17</h4>
                      </div>

                      <div className="pro-sale">
                        <h4>426 sale</h4>
                      </div>
                    </div>

                    <div className="pro-btn">
                      <button className="btn btn-normal btn-sm">
                        Live Demo
                      </button>
                      <button className="btn btn-normal btn-sm">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Slider>
          ) : (
            <p>Loading Image...</p>
          )}
        </div>
      </section>
    </>
  )
}

export default Tab_Product

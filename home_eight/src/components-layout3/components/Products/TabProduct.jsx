import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { Link } from 'react-router-dom'

const defaultCategoryImg = '/assets/images/defaultImg.png'

const TabProduct = () => {
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const [loading, setLoading] = useState(true)

  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/categories')
        const data = res.data?.data || []

        if (Array.isArray(data)) {
          const fixedData = data.map((cat) => {
            let cleanImage = cat.image
              ?.replace(/\\/g, '/')
              .replace(/\/\/+/g, '/')
              .replace('https:/', 'https://')

            return {
              ...cat,
              id: cat.id,
              name: cat.primary_categories_name,
              image: cleanImage,
            }
          })

          const shuffled = shuffleArray(fixedData)
          setCategories(shuffled)
          setSelectedCategory(shuffled[0])
        } else {
          setCategories([])
        }
      } catch (error) {
        console.error('Error fetching categories:', error)
        setCategories([])
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  const visibleCategories = showAll ? categories : categories.slice(0, 5)

  if (loading) {
    return <p style={{ textAlign: 'center' }}>Loading categories...</p>
  }

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
  }

  return (
    <section className="section-pt-space">
      <div className="tab-product-main">
        <div className="tab-prodcut-contain ">
          {/* CATEGORY LIST */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              margin: '40px 0',
            }}
            className="border"
          >
            <ul
              className="tabs tab-title "
              style={{
                display: 'flex',
                gap: '15px',
                margin: 0,
                padding: 0,
                listStyle: 'none',
                justifyContent: 'center',
                flexWrap: 'wrap',
                fontWeight: '700',
                fontSize: '14px',
                textTransform: 'uppercase',
              }}
            >
              {visibleCategories.map((cat) => (
                <li
                  key={cat.id}
                  className={selectedCategory?.id === cat.id ? 'current' : ''}
                  style={{
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    maxWidth: '150px',
                  }}
                  onClick={() => setSelectedCategory(cat)}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: '#f1bb3a',
                    }}
                  >
                    <img
                      src={cat.image || defaultCategoryImg}
                      alt={cat.name}
                      style={{
                        width: '30px',
                        height: '30px',
                        objectFit: 'contain',
                        border: '1px solid gray',
                      }}
                      onError={(e) =>
                        (e.currentTarget.src = defaultCategoryImg)
                      }
                    />
                    <span>{cat.name}</span>
                  </div>
                </li>
              ))}
            </ul>

            {/* VIEW MORE BUTTON BELOW */}
            {categories.length > 5 && (
              <button
                onClick={() => setShowAll(!showAll)}
                style={{
                  color: '#f1bb3a',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  // marginTop: '10px',
                }}
              >
                {showAll ? 'Show Less' : 'View More'}
              </button>
            )}
          </div>

          {/* SELECTED CATEGORY IMAGE SLIDER */}
          {selectedCategory && (
            <div
              style={{
                marginTop: '40px',
                maxWidth: '500px',
                marginLeft: 'auto',
                marginRight: 'auto',
                marginBottom: '40px',
              }}
            >
              <h4 style={{ textAlign: 'center', marginBottom: '20px' }}>
                {selectedCategory.name}
              </h4>

              <Slider {...sliderSettings}>
                <div>
                  <Link
                    to={`/category/${encodeURIComponent(selectedCategory.primary_categories_name)}`}
                    style={{ textDecoration: 'none', color: '#000' }}
                  >
                    <img
                      src={selectedCategory.image || defaultCategoryImg}
                      alt={selectedCategory.name}
                      style={{
                        width: '300px',
                        height: '300px',
                        objectFit: 'cover',
                        borderRadius: '10px',
                        margin: '0 auto',
                        border: '1px solid gray',
                      }}
                      onError={(e) =>
                        (e.currentTarget.src = defaultCategoryImg)
                      }
                    />
                  </Link>
                </div>
              </Slider>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default TabProduct

import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, Link } from 'react-router-dom'
import HeaderWarper from '../components/Header/HeaderWarper'
import Footer from '../components/Header/Footer'
import defaultCategoryImg from '/assets/images/defaultImg.png'

const CategoryPage = () => {
  const { primaryCategoryId } = useParams()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showDropdown, setShowDropdown] = useState(false)

  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/categories')

        const data = res.data?.data || []

        // ✅ CLEAN + FIX DATA
        const fixedData = data.map((cat) => {
          let cleanImage = cat.image
            ?.replace(/\\/g, '/')
            .replace(/\/\/+/g, '/')
            .replace('https:/', 'https://')

          return {
            id: cat.id,
            name: cat.primary_categories_name,
            description: cat.description,
            image: cleanImage,
          }
        })

        setCategories(shuffleArray(fixedData))
        setLoading(false)
      } catch (err) {
        console.error('Error fetching categories:', err)
        setCategories([])
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  if (loading) return <p>Loading categories...</p>
  if (!categories.length) return <p>No categories found.</p>

  const initialShowCount = 3
  const topCategories = categories.slice(0, initialShowCount)
  const dropdownCategories = categories.slice(initialShowCount)

  return (
    <>
      <HeaderWarper />

      {/* ===== TOP BAR ===== */}
      <div style={topBarWrapper}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {topCategories.map((cat, index) => (
            <Link
              key={cat.id}
              to={`/category/${primaryCategoryId}/${cat.id}`}
              style={{
                ...linkStyle,
                color: index === 0 ? '#007bff' : '#000',
              }}
            >
              {cat.name}
            </Link>
          ))}

          {dropdownCategories.length > 0 && (
            <div style={{ position: 'relative' }}>
              <button
                style={viewMoreBtnStyle}
                onClick={() => setShowDropdown((prev) => !prev)}
              >
                View More
              </button>

              {showDropdown && (
                <div style={dropdownMenuStyle}>
                  {dropdownCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/category/${primaryCategoryId}/${cat.id}`}
                      style={dropdownLinkStyle}
                      onClick={() => setShowDropdown(false)}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Breadcrumbs */}
        <div style={breadcrumbStyle}>
          <Link to="/layout3" style={breadcrumbLink}>
            Home
          </Link>
          <span style={breadcrumbSeparator}> &gt; </span>
          <span style={{ fontWeight: '600' }}>Categories</span>
        </div>
      </div>

      {/* ===== CATEGORY GRID ===== */}
      <div style={{ padding: '40px', background: 'white' }}>
        <h2 style={{ textAlign: 'center' }}>Categories</h2>

        <div style={gridStyle}>
          {categories.map((cat) => (
            <div key={cat.id} style={cardStyle}>
              <Link
                to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                style={{ textDecoration: 'none', color: '#000' }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {/* IMAGE */}
                  <div
                    style={{
                      width: '40%',
                      textAlign: 'center',
                      minWidth: '120px',
                      maxWidth: '120px',
                    }}
                  >
                    <img
                      src={cat.image || defaultCategoryImg}
                      alt={cat.name}
                      style={{
                        width: '100px',
                        height: '100px',
                        objectFit: 'cover',
                        borderRadius: '8px',
                      }}
                      onError={(e) => {
                        e.currentTarget.src = defaultCategoryImg
                      }}
                    />

                    <h6
                      style={{
                        marginTop: '10px',
                        fontWeight: '600',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {cat.name}
                    </h6>
                  </div>

                  {/* DESCRIPTION */}
                  <div style={{ width: '60%', paddingLeft: '15px' }}>
                    <p
                      style={{
                        fontSize: '13px',
                        color: '#666',
                        marginBottom: '8px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                      }}
                    >
                      {cat.description && cat.description.trim() !== ''
                        ? cat.description.replace(/<[^>]+>/g, '')
                        : 'High quality products available in this category.'}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  )
}

/* ===== STYLES ===== */

const topBarWrapper = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px 40px',
  backgroundColor: '#f8f8f8',
  borderBottom: '1px solid #ddd',
  flexWrap: 'wrap',
}

const linkStyle = {
  textDecoration: 'none',
  fontWeight: '600',
  whiteSpace: 'nowrap',
  marginRight: '10px',
}

const viewMoreBtnStyle = {
  padding: '5px 10px',
  border: '1px solid #007bff',
  borderRadius: '5px',
  backgroundColor: '#fff',
  color: '#007bff',
  cursor: 'pointer',
  fontWeight: '600',
}

const dropdownMenuStyle = {
  position: 'absolute',
  top: '100%',
  left: 0,
  backgroundColor: '#fff',
  border: '1px solid #ddd',
  borderRadius: '5px',
  minWidth: '150px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  zIndex: 1000,
  marginTop: '5px',
}

const dropdownLinkStyle = {
  display: 'block',
  padding: '8px 12px',
  textDecoration: 'none',
  color: '#000',
  fontWeight: '500',
}

const breadcrumbStyle = {
  fontSize: '14px',
  color: '#666',
}

const breadcrumbLink = {
  textDecoration: 'none',
  color: '#007bff',
}

const breadcrumbSeparator = {
  margin: '0 5px',
  color: '#999',
}

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '20px',
  marginTop: '20px',
}

const cardStyle = {
  padding: '20px',
  border: '1px solid #ddd',
  borderRadius: '10px',
  backgroundColor: '#fff',
  cursor: 'pointer',
  transition: '0.3s',
  minHeight: '170px',
}

export default CategoryPage

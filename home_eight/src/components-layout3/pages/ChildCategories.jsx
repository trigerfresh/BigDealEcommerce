import React, { useEffect, useState } from 'react'
import axios from 'axios'
import HeaderWarper from '../components/Header/HeaderWarper'
import Footer from '../components/Header/Footer'
import { useNavigate, useParams, Link } from 'react-router-dom'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const ChildCategoryPage = () => {
  const { categoryId, subCategoryId, childCategoryId } = useParams()
  const [childCategories, setChildCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showDropdown, setShowDropdown] = useState(false)
  const navigate = useNavigate()

  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5)

  useEffect(() => {
    const fetchChildCategories = async () => {
      try {
        const res = await axios.get(
          `${BASE_URL}/admin/getallchildcategoriesdata?page=1&limit=1000`,
        )

        const allData = res.data?.data || []
        console.log(allData)
        // 🔥 Filter by SubCategoryId
        const filteredChildCategories = allData.filter(
          (child) => String(child.subCategoryId) === String(subCategoryId),
        )
        // filteredChildCategories work maybe
        setChildCategories(shuffleArray(allData))
      } catch (err) {
        console.error('Error fetching child categories:', err)
        setChildCategories([])
      } finally {
        setLoading(false)
      }
    }

    fetchChildCategories()
  }, [subCategoryId])

  if (loading) return <p>Loading...</p>
  if (!childCategories.length) return <p>No child categories found.</p>

  const initialShowCount = 3
  const topChildCategories = childCategories.slice(0, initialShowCount)
  const dropdownChildCategories = childCategories.slice(initialShowCount)

  return (
    <>
      <HeaderWarper />

      {/* TOP BAR */}
      <div style={topBarWrapper}>
        {/* LEFT LINKS */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {topChildCategories.map((child, index) => (
            <Link
              key={child.id}
              to={`/layout3/child-category/${child.id}`}
              style={{
                ...linkStyle,
                color: index === 0 ? '#007bff' : '#000',
              }}
            >
              {child.childCategoryName || 'No Name'}
            </Link>
          ))}
          {/* VIEW MORE */}
          {dropdownChildCategories.length > 0 && (
            <div style={{ position: 'relative' }}>
              <button
                style={viewMoreBtnStyle}
                onClick={() => setShowDropdown((prev) => !prev)}
              >
                View More
              </button>

              {showDropdown && (
                <div style={dropdownMenuStyle}>
                  {dropdownChildCategories.map((child) => (
                    <Link
                      key={child.id}
                      to={`/layout3/child-category/${child.id}`}
                      style={dropdownLinkStyle}
                      onClick={() => setShowDropdown(false)}
                    >
                      {child.childCategoryName || 'No Name'}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* BREADCRUMBS */}
        <div style={breadcrumbWrapper}>
          <Link to="/layout3" style={breadcrumbLink}>
            Home
          </Link>

          <span style={breadcrumbSeparator}> &gt; </span>

          <Link to={`/layout3/category/${categoryId}`} style={breadcrumbLink}>
            Category
          </Link>

          <span style={breadcrumbSeparator}> &gt; </span>

          <Link
            to={`/layout3/subcategory/${subCategoryId}`}
            style={breadcrumbLink}
          >
            Sub Categories
          </Link>

          <span style={breadcrumbSeparator}> &gt; </span>

          <span style={{ fontWeight: '600' }}>Child Categories</span>
        </div>
      </div>

      {/* GRID */}
      <div style={{ padding: '40px', background: 'white' }}>
        <h2 style={{ textAlign: 'center' }}>Child Categories</h2>

        <div style={gridStyle}>
          {childCategories.map((child) => (
            <div
              key={child._id}
              style={cardStyle}
              onClick={() => navigate(`/layout3/child-category/${child._id}`)}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ width: '40%', textAlign: 'center' }}>
                  <img
                    src={
                      child.image
                        ? child.image.replace(/\\/g, '/')
                        : '/assets/images/defaultImg.png'
                    }
                    alt={child.childCategoryName || 'Child Category'}
                    style={{
                      width: '100px',
                      height: '100px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                    }}
                    onError={(e) =>
                      (e.target.src = '/assets/images/defaultImg.png')
                    }
                  />
                  <h6
                    style={{
                      marginTop: '10px',
                      fontWeight: '600',
                      maxWidth: '120px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {child.childCategoryName || 'No Name'}
                  </h6>
                </div>

                <div style={{ width: '60%', paddingLeft: '15px' }}>
                  <p
                    style={{
                      fontSize: '13px',
                      color: '#666',
                      marginBottom: '8px',
                    }}
                  >
                    {child.description && child.description.trim() !== ''
                      ? child.description
                      : 'High quality products available in this child category.'}
                  </p>

                  {/* <h6 style={{ fontWeight: "bold" }}>₹ {child.price || 0}</h6> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  )
}

/* STYLES */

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
  // color: "#000", // BLACK COLOR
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

const breadcrumbWrapper = {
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

export default ChildCategoryPage

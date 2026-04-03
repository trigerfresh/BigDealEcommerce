import { Link } from 'react-router-dom'
import React, { useState } from 'react'
import HeaderWarper from '../Header/HeaderWarper'
import Footer from '../Header/Footer'

const Profile = () => {
  const user = JSON.parse(localStorage.getItem('user'))

  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState(user)

  if (!user) {
    return <h3 style={{ padding: '40px' }}>Please login</h3>
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSave = () => {
    localStorage.setItem('user', JSON.stringify(formData))
    setEditMode(false)
  }

  return (
    <>
      <HeaderWarper />

      <div style={container}>
        {/* LEFT SIDEBAR */}
        <div style={sidebar}>
          <img
            src={formData.img || '/assets/img/sof.png'}
            alt="profile"
            style={profileImg}
          />
          <h4>{formData.fullname}</h4>

          <ul style={menu}>
            <li>
              <Link to="/layout3/profile" style={linkStyle}>
                👤 Profile
              </Link>
            </li>

            <li>
              <Link to="/layout3/cart" style={linkStyle}>
                📦 Orders
              </Link>
            </li>

            <li>
              <Link to="/layout3/wishlist" style={linkStyle}>
                ❤️ Wishlist
              </Link>
            </li>

            <li>
              <Link to="/layout3/profile" style={linkStyle}>
                📍 Address
              </Link>
            </li>

            <li>
              <Link to="/layout3/forgot-password" style={linkStyle}>
                🔒 Change Password
              </Link>
            </li>
          </ul>
        </div>

        {/* RIGHT CONTENT */}
        <div style={content}>
          <div style={headerRow}>
            <h2 style={{ margin: 0 }}>My Profile</h2>

            <div style={breadcrumbWrapper}>
              <Link to="/layout3" style={breadcrumbLink}>
                Home
              </Link>

              <span style={breadcrumbSeparator}> &gt; </span>

              <span style={{ fontWeight: '600', color: '#333' }}>
                My Profile
              </span>
            </div>
          </div>
          <div style={infoGrid}>
            {/* FULL NAME */}
            <div style={infoBox}>
              <label>Full Name</label>
              {editMode ? (
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  style={inputStyle}
                />
              ) : (
                <p>{formData.fullname}</p>
              )}
            </div>

            {/* EMAIL */}
            <div style={infoBox}>
              <label>Email</label>
              {editMode ? (
                <input
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={inputStyle}
                />
              ) : (
                <p>{formData.email}</p>
              )}
            </div>

            {/* PHONE */}
            <div style={infoBox}>
              <label>Phone</label>
              {editMode ? (
                <input
                  type="text"
                  name="phone"
                  value={formData.phone || ''}
                  onChange={handleChange}
                  style={inputStyle}
                />
              ) : (
                <p>{formData.phone || 'Not Available'}</p>
              )}
            </div>

            {/* CITY */}
            <div style={infoBox}>
              <label>City</label>
              {editMode ? (
                <input
                  type="text"
                  name="city"
                  value={formData.city || ''}
                  onChange={handleChange}
                  style={inputStyle}
                />
              ) : (
                <p>{formData.city || 'Not Available'}</p>
              )}
            </div>

            {/* ADDRESS */}
            <div style={infoBox}>
              <label>Address</label>
              {editMode ? (
                <input
                  type="text"
                  name="address"
                  value={formData.address || ''}
                  onChange={handleChange}
                  style={inputStyle}
                />
              ) : (
                <p>{formData.address || 'Not Available'}</p>
              )}
            </div>

            {/* PINCODE */}
            <div style={infoBox}>
              <label>Pincode</label>
              {editMode ? (
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode || ''}
                  onChange={handleChange}
                  style={inputStyle}
                />
              ) : (
                <p>{formData.pincode || 'Not Available'}</p>
              )}
            </div>
          </div>

          <button
            style={editBtn}
            onClick={editMode ? handleSave : () => setEditMode(true)}
          >
            {editMode ? 'Save Profile' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Profile

/* STYLES */
const headerRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '20px',
}

const breadcrumbWrapper = {
  fontSize: '14px',
  color: '#666',
  padding: '15px 40px',
  display: 'flex',
  justifyContent: 'flex-end',
  //   backgroundColor: "#fff",
}

const breadcrumbLink = {
  textDecoration: 'none',
  color: '#007bff',
}

const breadcrumbSeparator = {
  margin: '0 5px',
}
const container = {
  display: 'flex',
  minHeight: '80vh',
  background: '#f4f6fb',
}

const sidebar = {
  width: '250px',
  background: '#fff',
  padding: '30px',
  textAlign: 'center',
  boxShadow: '0 0 10px rgba(0,0,0,0.1)',
}

const profileImg = {
  width: '100px',
  height: '100px',
  borderRadius: '50%',
  objectFit: 'cover',
  marginBottom: '10px',
}

const menu = {
  listStyle: 'none',
  padding: 0,
  marginTop: '20px',
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '10px',
}

const linkStyle = {
  textDecoration: 'none',
  color: '#333',
  display: 'block',
  padding: '5px',
  borderRadius: '8px',
  transition: '0.3s',
}

const content = {
  flex: 1,
  padding: '40px',
}

const infoGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))',
  gap: '20px',
  marginTop: '20px',
}

const infoBox = {
  background: '#fff',
  padding: '15px',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
}

const inputStyle = {
  width: '100%',
  padding: '8px',
  marginTop: '5px',
  borderRadius: '5px',
  border: '1px solid #ccc',
}

const editBtn = {
  marginTop: '30px',
  background: '#007bff',
  color: '#fff',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '6px',
  cursor: 'pointer',
}

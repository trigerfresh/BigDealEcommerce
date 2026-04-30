import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../utils/auth'
import { useCart } from '../context/CartContext'
import defaultImg from './download.png'

const Profile = () => {
  const [user, setUser] = useState(null)
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({})
  const [profilePic, setProfilePic] = useState(null)
  const [loading, setLoading] = useState(true)

  const { setCartItems } = useCart()
  const navigate = useNavigate()

  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!token) {
      navigate('/')
      return
    }
    const fetchProfile = async () => {
      try {
        const res = await axios.get('http://localhost:2600/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` },
        })
        setUser(res.data.user)
        setFormData(res.data.user)
      } catch (err) {
        console.error(err)
        if (err.response?.status === 401) {
          logout()
          navigate('/login')
        } else {
          alert('Failed to fetch profile')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [token])

  if (loading) return <h3>Loading...</h3>
  if (!user) return <h3>Please login</h3>

  const handleChange = (e) => {
    const { name, value, files } = e.target
    if (name === 'picture') {
      setProfilePic(files[0])
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  const handleSave = async () => {
    try {
      const data = new FormData()
      data.append('fullname', formData.fullname)
      data.append('phone', formData.phone || '')
      data.append('city', formData.city || '')
      data.append('address', formData.address || '')
      data.append('zipcode', formData.zipcode || '')
      if (profilePic) data.append('picture', profilePic)

      const res = await axios.put(
        'http://localhost:2600/api/auth/update-profile',
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        },
      )

      alert(res.data.message)
      // Refresh user
      const updatedProfile = await axios.get(
        'http://localhost:2600/api/auth/profile',
        { headers: { Authorization: `Bearer ${token}` } },
      )
      setUser(updatedProfile.data.user)
      setFormData(updatedProfile.data.user)
      setEditMode(false)
    } catch (err) {
      console.error(err)
      alert('Failed to update profile')
    }
  }

  const handleLogout = async () => {
    logout()
    setUser(null)
    setCartItems([])
    window.dispatchEvent(new Event('authChange'))
    window.dispatchEvent(new Event('wishlistUpdated'))
    navigate('/')
  }

  return (
    <div style={container}>
      {/* LEFT SIDEBAR */}
      <div style={sidebar}>
        <img
          src={
            profilePic
              ? URL.createObjectURL(profilePic)
              : user.picture
                ? `http://localhost:2600/uploads/${user.picture}`
                : '/assets/img/download.png'
          }
          alt="profile"
          style={profileImg}
        />
        <h4>{user.fullname}</h4>

        <ul style={menu}>
          <li>
            <Link to="/profile" style={linkStyle}>
              <i className="fa-regular fa-circle-user"></i> Profile
            </Link>
          </li>
          <li>
            <Link to="/userOrders" style={linkStyle}>
              📦 Orders
            </Link>
          </li>
          <li>
            <Link to="/wishlistPage" style={linkStyle}>
              <i className="fa-regular fa-heart"></i> Wishlist
            </Link>
          </li>

          <li>
            <Link to="/cartPage" style={linkStyle}>
              <i className="fa-solid fa-cart-arrow-down"></i> Cart
            </Link>
          </li>

          <li>
            <button onClick={handleLogout} style={linkStyle}>
              <i className="fas fa-sign-out"></i> Logout
            </button>
          </li>
        </ul>
      </div>

      {/* RIGHT CONTENT */}
      <div style={content}>
        <h2>My Profile</h2>
        <div style={infoGrid}>
          <div style={infoBox}>
            <label>Profile Picture</label>
            {editMode && (
              <input
                type="file"
                name="picture"
                accept="image/*"
                onChange={handleChange}
              />
            )}
          </div>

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
              <p>{user.fullname}</p>
            )}
          </div>

          <div style={infoBox}>
            <label>Email</label>
            <p>{user.email}</p>
          </div>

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
              <p>{user.phone || 'Not Available'}</p>
            )}
          </div>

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
              <p>{user.city || 'Not Available'}</p>
            )}
          </div>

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
              <p>{user.address || 'Not Available'}</p>
            )}
          </div>

          <div style={infoBox}>
            <label>Zipcode</label>
            {editMode ? (
              <input
                type="text"
                name="zipcode"
                value={formData.zipcode || ''}
                onChange={handleChange}
                style={inputStyle}
              />
            ) : (
              <p>{user.zipcode || 'Not Available'}</p>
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
  flexDirection: window.innerWidth < 768 ? 'column' : 'row',
  minHeight: '100vh',
  background: '#f4f6fb',
}

const sidebar = {
  width: window.innerWidth < 768 ? '100%' : '250px',
  padding: window.innerWidth < 768 ? '20px' : '30px',
  background: '#fff',
  textAlign: 'center',
  boxShadow: '0 0 10px rgba(0,0,0,0.1)',
}

const profileImg = {
  width: window.innerWidth < 768 ? '80px' : '100px',
  height: window.innerWidth < 768 ? '80px' : '100px',
  borderRadius: '50%',
  objectFit: 'cover',
  marginBottom: '10px',
}

const menu = {
  listStyle: 'none',
  padding: 0,
  marginTop: '20px',
  display: 'grid',
  gridTemplateColumns: window.innerWidth < 768 ? '1fr' : '1fr 1fr', // ✅ fix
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
  padding: window.innerWidth < 768 ? '20px' : '40px',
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

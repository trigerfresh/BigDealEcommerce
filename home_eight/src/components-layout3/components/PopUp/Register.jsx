import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import HeaderWarper from '../Header/HeaderWarper'
import Footer from '../Header/Footer'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const Register = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    companyId: '',
    createdBy: '6440a7f9c123456789abcdef',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (
      !formData.fullname ||
      !formData.email ||
      !formData.password ||
      !formData.companyId
    ) {
      alert('All fields are required!')
      return
    }

    try {
      const payload = { ...formData, companyId: Number(formData.companyId) }
      const res = await axios.post(`${BASE_URL}/password/register`, payload)
      alert(res.data.message || 'Registered Successfully!')
      navigate('/layout3/login')
    } catch (err) {
      console.error(err.response?.data || err.message)
      alert(err.response?.data?.message || 'Error registering')
    }
  }

  return (
    <>
      <HeaderWarper />

      <div style={styles.container}>
        {/* LEFT SIDE */}
        <div style={styles.left}>
          <div style={styles.left}>
            {/* Breadcrumb */}
            <div style={styles.breadcrumb}>
              <Link to="/layout3" style={styles.breadcrumbLink}>
                Home
              </Link>

              <span style={styles.breadcrumbSeparator}>&gt;</span>

              <span style={styles.breadcrumbCurrent}>Register</span>
            </div>
          </div>
          <h1 style={styles.title}>
            Join{' '}
            <span style={{ color: ' rgba(236, 167, 6, 0.5)' }}>BigDeal</span>
          </h1>

          <h4>to unlock exclusive offers and the best shopping experience.</h4>
          <p style={styles.subtitle}>
            Create an account to explore amazing products and deals. Start your
            shopping journey today.
          </p>

          <img
            src="https://cdn-icons-png.flaticon.com/512/891/891419.png"
            alt="register"
            style={{ width: '200px', marginTop: '20px' }}
          />
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.formCard}>
          <h2 style={{ marginBottom: '20px' }}>Create Account</h2>

          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              name="fullname"
              placeholder="Full Name"
              value={formData.fullname}
              onChange={handleChange}
              style={styles.input}
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
            />

            <input
              name="companyId"
              type="number"
              placeholder="Company ID"
              value={formData.companyId}
              onChange={handleChange}
              style={styles.input}
            />

            <button type="submit" style={styles.button}>
              Register
            </button>
          </form>

          <p style={{ marginTop: '20px', textAlign: 'center' }}>
            Already have an account?{' '}
            <Link
              to="/layout3/login"
              style={{ color: '#007bff', fontWeight: 'bold' }}
            >
              Login
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Register

const styles = {
  container: {
    display: 'flex',
    minHeight: '85vh',
    padding: '40px',
    background: 'linear-gradient(135deg,#f6f9fc,#eef2ff)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '50px',
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px', // space between items
    fontSize: '14px',
  },
  left: {
    flex: 1,
    maxWidth: '500px',
  },

  title: {
    fontSize: '48px',
    fontWeight: 'bold',
  },

  subtitle: {
    marginTop: '15px',
    color: '#555',
    lineHeight: '1.6',
  },

  formCard: {
    width: '420px',
    background: '#fff',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },

  input: {
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '14px',
    outline: 'none',
  },

  button: {
    padding: '12px',
    background: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: '0.3s',
  },
}

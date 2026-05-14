import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {
  const navigate = useNavigate()

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('http://localhost:2600/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (res.ok) {
        localStorage.setItem('token', data.token)

        const profileRes = await axios.get(
          'http://localhost:2600/api/auth/profile',
          {
            headers: {
              Authorization: `Bearer ${data.token}`,
            },
          },
        )

        localStorage.setItem('user', JSON.stringify(profileRes.data.user))
        window.dispatchEvent(new Event('authChange'))

        navigate('/')
        alert('Login successful')
      } else {
        alert(data.error || data.message || 'Login failed')
      }
    } catch (err) {
      console.error(err)
      alert('Server error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        ...styles.container,
        flexDirection: isMobile ? 'column' : 'row',
        padding: isMobile ? '20px' : '40px',
      }}
    >
      {/* LEFT SIDE HIDE ON MOBILE */}
      {!isMobile && (
        <div style={styles.left}>
          <div style={styles.breadcrumb}>
            <Link to="/layout3" style={styles.breadcrumbLink}>
              Home
            </Link>

            <span style={styles.breadcrumbSeparator}>&gt;</span>

            <span style={styles.breadcrumbCurrent}>Login</span>
          </div>

          <h1 style={styles.title}>
            Welcome Back to{' '}
            <span style={{ color: 'rgba(236, 167, 6, 0.8)' }}>BigDeal</span>
          </h1>

          <h4>Login to continue your shopping journey.</h4>

          <p style={styles.subtitle}>
            Access your account to explore amazing products, manage orders, and
            grab the best deals.
          </p>

          <img
            src="https://cdn-icons-png.flaticon.com/512/5087/5087579.png"
            alt="login"
            style={{ width: '200px', marginTop: '20px' }}
          />
        </div>
      )}

      {/* RIGHT SIDE */}
      <div
        style={{
          ...styles.formCard,
          width: isMobile ? '100%' : '420px',
        }}
      >
        <h2 style={{ marginBottom: '20px' }}>Login</h2>

        <form onSubmit={handleLogin} style={styles.form}>
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            style={styles.input}
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            style={styles.input}
            value={form.password}
            onChange={handleChange}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Loading...' : 'Login'}
          </button>
        </form>

        <p style={{ marginTop: '15px', textAlign: 'center' }}>
          Forgot password?{' '}
          <Link to="/layout3/forgot-password" style={{ color: '#007bff' }}>
            Click here
          </Link>
        </p>

        <p style={{ marginTop: '10px', textAlign: 'center' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#007bff', fontWeight: 'bold' }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login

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
    gap: '6px',
    fontSize: '14px',
  },

  breadcrumbLink: {
    textDecoration: 'none',
    color: '#007bff',
  },

  breadcrumbSeparator: {
    color: '#888',
  },

  breadcrumbCurrent: {
    fontWeight: '500',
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
  },
}

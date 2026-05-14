import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const RegisterPage = () => {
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
    fullname: '',
    email: '',
    password: '',
    city: '',
    phone: '',
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('http://localhost:2600/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (res.ok) {
        alert('Registration successful ✅')
        navigate('/')
      } else {
        alert(data.error || data.message || 'Registration failed')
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
        ...styles.page,
        flexDirection: isMobile ? 'column' : 'row',
      }}
    >
      {/* LEFT SIDE HIDE ON MOBILE */}
      {!isMobile && (
        <div style={styles.left}>
          <div style={styles.breadcrumb}>
            <Link to="/" style={styles.breadcrumbLink}>
              Home
            </Link>

            <span style={styles.breadcrumbSeparator}>&gt;</span>

            <span style={styles.breadcrumbCurrent}>Register</span>
          </div>

          <h1 style={styles.title}>
            Join{' '}
            <span style={{ color: 'rgba(236, 167, 6, 0.5)' }}>BigDeal</span>
          </h1>

          <h4 style={{ paddingLeft: '10px' }}>
            to unlock exclusive offers and the best shopping experience.
          </h4>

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
      )}

      {/* REGISTER CARD */}
      <div
        style={{
          ...styles.card,
          width: isMobile ? '100%' : '400px',
        }}
      >
        <h2 style={styles.cardTitle}>Create an Account</h2>

        <form onSubmit={handleRegister} style={styles.form}>
          <input
            name="fullname"
            type="text"
            placeholder="Full Name"
            value={form.fullname}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="city"
            type="text"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="phone"
            type="text"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '15px' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#007bff' }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage

// ================== STYLES ==================
const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg,#f6f9fc,#eef2ff)',
    padding: '20px',
    gap: '40px',
  },

  left: {
    maxWidth: '500px',
  },

  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '14px',
    marginBottom: '20px',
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

  title: {
    fontSize: '42px',
    fontWeight: 'bold',
    marginBottom: '10px',
    paddingLeft: '10px',
  },

  cardTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    marginBottom: '20px',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '20px',
    paddingLeft: '10px',
    lineHeight: '1.6',
  },

  card: {
    background: '#fff',
    borderRadius: '12px',
    padding: '30px 25px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    margin: '10px',
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },

  input: {
    padding: '15px',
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
    marginTop: '10px',
  },
}

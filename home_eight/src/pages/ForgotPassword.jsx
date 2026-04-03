import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const ForgotPassword = () => {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const BASE_URL = 'http://localhost:2600/api/auth'

  const handleEmailSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await axios.post(`${BASE_URL}/send-otp`, { email })
      alert('OTP sent to your email.')
      setStep(2)
    } catch (err) {
      alert(err.response?.data?.message || 'Error sending otp')
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await axios.post(`${BASE_URL}/reset-password-otp`, {
        email,
        otp,
        password: newPassword,
      })

      alert('Password reset successful.')
      setStep(1)
      setEmail('')
      setOtp('')
      setNewPassword('')
    } catch (err) {
      alert(err.response?.data?.message || 'Error resetting password')
    } finally {
      setLoading(false)
    }
  }
  return (
    <div style={styles.container}>
      {/* LEFT SIDE */}
      <div style={styles.left}>
        <div style={styles.breadcrumb}>
          <Link to="/" style={styles.link}>
            Home
          </Link>
          <span>&gt;</span>
          <span>Forgot Password</span>
        </div>

        <h1 style={styles.title}>
          Reset Your <span style={{ color: '#ff9800' }}>Password</span>
        </h1>

        <p style={styles.subtitle}>
          Enter your email, receive OTP, and reset your password securely.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.card}>
        {step === 1 && (
          <form onSubmit={handleEmailSubmit} style={styles.form}>
            <h2>Forgot Password</h2>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />

            <button style={styles.button} disabled={loading}>
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleResetPassword} style={styles.form}>
            <h2>Reset Password</h2>

            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={styles.input}
              required
            />

            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              style={styles.input}
              required
            />

            <button style={styles.button} disabled={loading}>
              {loading ? 'Updating...' : 'Reset Password'}
            </button>
          </form>
        )}

        <p style={{ marginTop: '15px', textAlign: 'center' }}>
          Remember password?{' '}
          <Link to="/" style={styles.link}>
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default ForgotPassword

// ✅ STYLES
const styles = {
  container: {
    display: 'flex',
    minHeight: '85vh',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '50px',
    padding: '40px',
    background: '#f5f7fb',
  },

  left: {
    maxWidth: '400px',
  },

  title: {
    fontSize: '40px',
    fontWeight: 'bold',
  },

  subtitle: {
    marginTop: '10px',
    color: '#555',
  },

  breadcrumb: {
    marginBottom: '10px',
    fontSize: '14px',
    color: '#777',
  },

  link: {
    color: '#007bff',
    textDecoration: 'none',
  },

  card: {
    width: '400px',
    background: '#fff',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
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
  },

  button: {
    padding: '12px',
    background: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
}

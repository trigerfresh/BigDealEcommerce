import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import HeaderWarper from '../Header/HeaderWarper'
import Footer from '../Header/Footer'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const ForgotPassword = () => {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const handleEmailSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${BASE_URL}/password/forgot-password`, { email })
      alert('OTP sent to your email!')
      setStep(2)
    } catch (err) {
      alert(err.response?.data?.message || 'Error sending OTP')
    }
  }

  const handleResetPassword = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${BASE_URL}/password/reset-password`, {
        email,
        otp,
        newPassword,
      })
      alert('Password reset successful!')
      setStep(1)
      setEmail('')
      setOtp('')
      setNewPassword('')
    } catch (err) {
      alert(err.response?.data?.message || 'Error resetting password')
    }
  }

  return (
    <>
      <HeaderWarper />

      <div style={styles.container}>
        {/* LEFT SIDE */}
        <div style={styles.left}>
          <div style={styles.breadcrumb}>
            <Link to="/layout3" style={styles.breadcrumbLink}>
              Home
            </Link>

            <span style={styles.breadcrumbSeparator}>&gt;</span>

            <span style={styles.breadcrumbCurrent}>Forgot Password</span>
          </div>

          <h1 style={styles.title}>
            Reset Your{' '}
            <span style={{ color: 'rgba(236, 167, 6, 0.8)' }}>Password</span>
          </h1>

          <h4>Secure your account and continue shopping.</h4>

          <p style={styles.subtitle}>
            Enter your email to receive an OTP and reset your password safely.
          </p>

          <img
            src="https://cdn-icons-png.flaticon.com/512/3064/3064155.png"
            alt="reset password"
            style={{ width: '200px', marginTop: '20px' }}
          />
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.formCard}>
          {step === 1 && (
            <form onSubmit={handleEmailSubmit} style={styles.form}>
              <h2 style={{ marginBottom: '10px' }}>Forgot Password</h2>

              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
                required
              />

              <button type="submit" style={styles.button}>
                Send OTP
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleResetPassword} style={styles.form}>
              <h2 style={{ marginBottom: '10px' }}>Reset Password</h2>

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
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                style={styles.input}
                required
              />

              <button type="submit" style={styles.button}>
                Reset Password
              </button>
            </form>
          )}

          <p style={{ marginTop: '20px', textAlign: 'center' }}>
            Remember your password?{' '}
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

export default ForgotPassword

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

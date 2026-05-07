// ScrollToTop.jsx
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ScrollOnTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // optional (remove if instant chahiye)
    })
  }, [pathname])

  return null
}

export default ScrollOnTop

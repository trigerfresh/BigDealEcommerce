import React, { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export const useCart = () => useContext(CartContext)

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return setCartItems([])
      const res = await fetch('http://localhost:2600/api/cart', {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (data.success) setCartItems(data.data || [])
      else setCartItems([])
    } catch (err) {
      console.error(err)
      setCartItems([])
    }
  }

  const removeFromCart = async (productid) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const res = await fetch(
        `http://localhost:2600/api/cart/delete/${productid}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        },
      )
      const data = await res.json()
      if (data.success) {
        setCartItems((prev) =>
          prev.filter((item) => item.productid !== productid),
        )
      }
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchCart()
  }, [])

  return (
    <CartContext.Provider
      value={{ cartItems, setCartItems, fetchCart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

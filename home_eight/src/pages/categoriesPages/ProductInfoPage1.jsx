import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import RelatedProducts from '../RelatedProducts'
import BottomProducts from './BottomProducts'
import defaultImg from './download.jfif'

const ProductInfoPage = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const { cartItems, fetchCart } = useCart()

  const fetchProduct = async () => {
    try {
      // ✅ HANDLE undefined route
      if (!id || id === 'undefined') {
        setNotFound(true)
        setProduct(null)
        return
      }

      const res = await fetch(`http://localhost:2600/api/product/${id}`)
      const data = await res.json()

      if (data.success && data.data) {
        setProduct(data.data)
        setNotFound(false)
      } else {
        setProduct(null)
        setNotFound(true)
      }
    } catch (err) {
      console.error(err)
      setProduct(null)
      setNotFound(true)
    }
  }

  useEffect(() => {
    fetchProduct()
  }, [id])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [id])

  useEffect(() => {
    if (!product) return

    const cartItem = cartItems?.find(
      (item) => item.productid === product.productid,
    )

    setProduct((prev) => ({
      ...prev,
      quantity: (prev?.quantity || 0) - (cartItem?.quantity || 0),
      out_of_stock:
        prev?.out_of_stock === 1 ||
        (prev?.quantity || 0) - (cartItem?.quantity || 0) <= 0
          ? 1
          : 0,
    }))
  }, [cartItems, product?.productid])

  const handleAddToWishlist = async (product) => {
    try {
      const token = localStorage.getItem('token')

      const res = await fetch(
        'http://localhost:2600/api/wishlist/addwishlist',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          body: JSON.stringify({
            productid: product.productid,
            product_desc_id: product.product_desc_id || product.productid,
            quantity: 1,
            unit_price: product.sale_price,
          }),
        },
      )

      const data = await res.json()
      if (data.success) {
        alert('Added to wishlist ❤️')
        window.dispatchEvent(
          new CustomEvent('wishlistUpdated', {
            detail: { time: Date.now() },
          }),
        )
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handleAddToCart = async (product) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return alert('Please login.')

      const res = await fetch('http://localhost:2600/api/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productid: product.productid,
          quantity: 1,
          unit_price: product.sale_price,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        alert('Added to cart ✅')
        fetchCart()

        setProduct((prev) => ({
          ...prev,
          quantity: (prev?.quantity || 0) - 1,
          out_of_stock: (prev?.quantity || 0) - 1 <= 0 ? 1 : 0,
        }))
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.error(err)
    }
  }

  // ✅ LOADING
  if (!product && !notFound)
    return <div className="text-center mt-5">Loading...</div>

  // ✅ NOT FOUND CASE (IMPORTANT FIX)
  if (notFound || !id || id === 'undefined') {
    return (
      <div className="container mt-4">
        <div className="text-center m-5">
          <h4>No Products Found</h4>
        </div>

        {/* 🔥 SHOW RELATED PRODUCTS */}
        <RelatedProducts category="all" />

        {/* 🔥 SHOW NEW PRODUCTS */}
        <BottomProducts />
      </div>
    )
  }

  const isInStock = product.quantity > 0 && product.out_of_stock === 0

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-5 text-center">
          <img
            src={encodeURI(product.image) || defaultImg}
            alt={product.item_name}
            className="img-fluid border p-2"
            style={{ maxHeight: '400px', objectFit: 'contain' }}
            onError={(e) => {
              e.currentTarget.src = defaultImg // fallback if image fails to load
            }}
          />
        </div>

        <div className="col-md-7">
          <h2 className="mb-3">{product.item_name}</h2>
          <div
            className="mb-1"
            dangerouslySetInnerHTML={{ __html: product.product_description }}
          />

          <div className="mb-2">
            <b>SKU Code: </b>
            {product.sku_code || 'N/A'}
          </div>

          {/* <div className="mb-2">
            <b>Category: </b>
            {product.primary_categories_name}
          </div> */}

          <div className="mb-2">
            <b>Category: </b>
            {product.category}
          </div>

          <div className="mb-2">
            <b>Price: </b>
            <span className="text-danger fs-5">
              ₹{product.sale_price || 'NA'}
            </span>
          </div>

          <div className="mb-2">
            <b>Market Price: </b>
            <span className="text-decoration-line-through">
              ₹{product.mrp_price || 'NA'}
            </span>
          </div>

          <p>
            <b>Available Qty:</b> {product.quantity}
          </p>

          <p>
            <b>Status:</b>{' '}
            {isInStock ? (
              <span className="text-success">In Stock</span>
            ) : (
              <span className="text-danger">Out of Stock</span>
            )}
          </p>

          {isInStock ? (
            <button
              className="btn btn-warning btn-lg"
              onClick={() => handleAddToCart(product)}
            >
              Add to Cart
            </button>
          ) : (
            <button className="btn btn-secondary btn-lg" disabled>
              Out of Stock
            </button>
          )}

          <button className="btn btn-warning btn-lg m-1">
            <i
              className="fa fa-heart"
              style={{ color: 'white' }}
              onClick={() => handleAddToWishlist(product)}
            ></i>
          </button>
        </div>
      </div>

      <div className="m-5">
        <h4>Product Details</h4>
        <div
          className="mb-1"
          dangerouslySetInnerHTML={{ __html: product.product_description }}
        />{' '}
      </div>

      {product.category && <RelatedProducts category={product.category} />}
    </div>
  )
}

export default ProductInfoPage

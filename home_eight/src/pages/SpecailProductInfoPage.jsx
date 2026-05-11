import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import RelatedProducts from './RelatedProducts'
import defaultImg from './download.jfif'

const SpecailProductInfoPage = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const { cartItems, fetchCart } = useCart() // ✅ use cartItems
  const [originalQty, setOriginalQty] = useState(0)

  // Fetch product info
  const fetchProduct = async () => {
    try {
      const res = await fetch(`http://localhost:2600/api/special/${id}`)
      const data = await res.json()
      if (data.success && data.data) {
        setProduct(data.data) // ✅ direct object
        setOriginalQty(data.data.quantity)
        setNotFound(false)
      } else {
        setNotFound(true)
      }
    } catch (err) {
      console.error(err)
      setNotFound(true)
    }
  }

  useEffect(() => {
    fetchProduct()
  }, [id])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [id])

  // Update product quantity live based on cart changes
  useEffect(() => {
    if (!product) return
    // ✅ Safe check
    const cartItem = cartItems?.find(
      (item) => item.productid === product.productid,
    )
    setProduct((prev) => ({
      ...prev,
      quantity: prev.quantity - (cartItem?.quantity || 0),
      out_of_stock:
        product.out_of_stock === 1 ||
        product.quantity - (cartItem?.quantity || 0) <= 0
          ? 1
          : 0,
    }))
  }, [cartItems, product?.productid])
  // dependency ensures live update

  // Add to wishlist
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
        window.dispatchEvent(new Event('wishlistUpdated'))
      } else alert(data.message)
    } catch (err) {
      console.error(err)
    }
  }

  // Add to cart
  const handleAddToCart = async (product) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('Please login.')
        return
      }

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
        fetchCart() // update cart context

        // reduce quantity in UI instantly
        setProduct((prev) => ({
          ...prev,
          quantity: prev.quantity - 1,
          out_of_stock: prev.quantity - 1 <= 0 ? 1 : 0,
        }))
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.error(err)
    }
  }

  if (!product && !notFound)
    return <div className="text-center mt-5">Loading...</div>

  if (notFound)
    return (
      <div className="container mt-4">
        <div className="text-center m-5">
          <h4>No Products Found</h4>
        </div>

        {/* ✅ Related Products niche show */}
        <RelatedProducts category="all" />
      </div>
    )
  const isInStock = product.quantity > 0 && product.out_of_stock === 0

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Product Image */}
        <div className="col-md-5 text-center">
          <img
            src={encodeURI(product.image1) || defaultImg}
            alt={product.item_name}
            className="img-fluid border p-2"
            style={{ maxHeight: '400px', objectFit: 'contain' }}
            onError={(e) => {
              e.currentTarget.src = defaultImg
            }}
          />
        </div>

        {/* Product Details */}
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

          <div className="mb-2">
            <b>Category: </b>
            {product.primary_categories_name}
          </div>

          <div className="mb-2">
            <b>Subcategory: </b>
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
          dangerouslySetInnerHTML={{ __html: product.product_description }}
        />
      </div>

      <div className="mb-5">
        {product.category && <RelatedProducts category={product.category} />}
      </div>
    </div>
  )
}

export default SpecailProductInfoPage

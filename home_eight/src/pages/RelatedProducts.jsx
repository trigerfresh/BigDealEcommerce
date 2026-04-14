import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import noImage from '/assets/img/sof.png'

const RelatedProducts = ({ category }) => {
  const [products, setProducts] = useState([])

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5)
  }

  useEffect(() => {
    if (!category) {
      fetchRandomProducts()
      return
    }

    // Step 1: Try category-wise fetch
    fetch(
      `http://localhost:2600/api/subcategory/${encodeURIComponent(category)}`,
    )
      .then((res) => res.json())
      .then((data) => {
        const items = data.data || []

        if (items.length > 0) {
          // setProducts(getMinimumFive(items))
          const shuffled = shuffleArray(items)
          setProducts(shuffled.slice(0, 5))
        } else {
          // Step 2: fallback to random
          fetchRandomProducts()
        }
      })
      .catch(() => fetchRandomProducts())
  }, [category])

  const fetchRandomProducts = () => {
    fetch('http://localhost:2600/api/products')
      .then((res) => res.json())
      .then((data) => {
        const items = data.data || []
        const shuffled = shuffleArray(items)
        setProducts(getMinimumFive(shuffled))
      })
      .catch((err) => console.error(err))
  }

  const getMinimumFive = (items) => {
    const shuffled = [...items].sort(() => 0.5 - Math.random())

    let selected = shuffled.slice(0, 5)

    while (selected.length < 5 && shuffled.length > 0) {
      selected.push(shuffled[selected.length % shuffled.length])
    }

    return selected
  }

  if (!products.length) return null

  return (
    <div style={{ marginTop: '50px' }}>
      <h3 style={{ marginBottom: '30px' }}>
        {category ? `More in ${category}` : 'Recommended Products'}
      </h3>

      <div
        style={{
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap',
          paddingBottom: '20px',
        }}
      >
        {products.map((prod) => (
          <div
            key={prod.productid || prod.id}
            style={{
              width: '200px',
              textAlign: 'center',
              padding: '20px',
              boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)',
            }}
          >
            <Link
              to={`/product-details/${prod.productid || prod.id}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <img
                src={prod.image || noImage}
                alt={prod.item_name}
                style={{
                  width: '100%',
                  height: '150px',
                  objectFit: 'cover',
                  borderRadius: '6px',
                }}
              />
              <h5 className="pt-1">
                {(prod.item_name || '').split(' ').slice(0, 3).join(' ')}
              </h5>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RelatedProducts

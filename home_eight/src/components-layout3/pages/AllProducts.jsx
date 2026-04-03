import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate, Link } from 'react-router-dom'
import HeaderWarper from '../components/Header/HeaderWarper'
import Footer from '../components/Header/Footer'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const AllProduct = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [products, setProducts] = useState([])

  // Shuffle function
  const shuffleArray = (array) => {
    const shuffled = [...array]

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }

    return shuffled
  }

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/admin/allproductswithdetails`)

        const productList = res.data.data || []
        const productsWithPrice = await Promise.all(
          productList.map(async (product) => {
            try {
              const priceRes = await axios.get(
                `${BASE_URL}/admin/get-product-price?productid=${product.productid}`,
              )

              return {
                ...product,
                priceDetails: priceRes.data.findProDetails,
              }
            } catch (err) {
              return product
            }
          }),
        )

        setProducts(productsWithPrice)
      } catch (err) {
        console.log(err)
      }
    }

    fetchProducts()
  }, [])

  const getImage = (img) => {
    if (!img || img.trim() === '') {
      return '/assets/img/sof.png'
    }

    return `${img.replace(/\\/g, '/')}`
  }

  return (
    <>
      <HeaderWarper />

      <div style={{ backgroundColor: '#fff', minHeight: '100vh' }}>
        {/* Breadcrumb */}
        <div style={breadcrumbWrapper}>
          <Link to="/layout3" style={breadcrumbLink}>
            Home
          </Link>

          <span style={breadcrumbSeparator}> &gt; </span>

          <Link
            to={`/layout3/category/:primaryCategoryId`}
            style={breadcrumbLink}
          >
            Category
          </Link>

          <span style={breadcrumbSeparator}> &gt; </span>

          <Link
            to={`/layout3/category/:primaryCategoryId/:categoryId`}
            style={breadcrumbLink}
          >
            Sub Categories
          </Link>

          <span style={breadcrumbSeparator}> &gt; </span>

          <Link
            to={`/layout3/subcategory/:subCategoryId`}
            style={breadcrumbLink}
          >
            Child Categories
          </Link>

          <span style={breadcrumbSeparator}> &gt; </span>

          <span style={{ fontWeight: '600' }}>Products</span>
        </div>

        {/* Products */}
        <div className="container">
          <div className="row">
            {products.map((product) => (
              <div className="col-md-3 mb-4" key={product._id}>
                <div
                  className="product-card"
                  style={{
                    border: '1px solid #ddd',
                    padding: '10px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    backgroundColor: '#fff',
                    borderRadius: '6px',
                  }}
                  onClick={() =>
                    navigate(`/layout3/product/${product._id}`, {
                      state: { fromCategory: true },
                    })
                  }
                >
                  <img
                    src={getImage(product.image1)}
                    alt={product.itemName}
                    style={{
                      width: '100%',
                      height: '250px',
                      objectFit: 'cover',
                    }}
                    onError={(e) => (e.target.src = '/assets/img/sof.png')}
                  />
                  <div style={{ marginTop: '10px' }}>
                    {/* Row 1 : Name + MRP */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        color: 'black',
                      }}
                    >
                      <h6 style={{ margin: 0 }}>{product.itemName}</h6>

                      <span style={{ fontWeight: '600' }}>
                        ₹{product.priceDetails?.salePrice ?? 0}
                      </span>
                    </div>

                    {/* Row 2 : Ratings + Sale Price */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: '5px',
                      }}
                    >
                      <div style={{ color: '#f5a623', fontSize: '14px' }}>
                        ⭐⭐⭐⭐☆
                      </div>

                      <span
                        style={{
                          textDecoration: 'line-through',
                          color: 'green',
                          fontWeight: '600',
                        }}
                      >
                        ₹{product.priceDetails?.mrpPrice ?? 0}
                      </span>
                    </div>
                  </div>{' '}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

const breadcrumbWrapper = {
  fontSize: '14px',
  color: '#666',
  padding: '15px 20px',
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  backgroundColor: '#fff',
}

const breadcrumbLink = {
  textDecoration: 'none',
  color: '#007bff',
}

const breadcrumbSeparator = {
  margin: '0 5px',
  color: '#999',
}

export default AllProduct

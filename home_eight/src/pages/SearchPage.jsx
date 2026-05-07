import axios from 'axios'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import download from './download.jfif'

const SearchPage = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()

  const query = new URLSearchParams(useLocation().search).get('q')

  useEffect(() => {
    if (!query) return

    const fetchSearch = async () => {
      try {
        setLoading(true)

        const res = await axios.get(
          `http://localhost:2600/api/search?q=${query}`,
        )

        setProducts(res.data.data || [])
      } catch (err) {
        console.error(err)
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchSearch()
  }, [query])

  if (loading)
    return <h3 style={{ textAlign: 'center', padding: '20px' }}>Loading...</h3>
  return (
    <div className="container mt-4">
      {/* <h3>Search Results for: "{query}"</h3> */}

      <div className="row">
        {products.length === 0 ? (
          <p>No products found</p>
        ) : (
          products.map((p) => (
            <div className="col-md-3 mb-4" key={p.productid}>
              <div
                className="card h-100 pt-1"
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/product-details/${p.productid}`)}
              >
                <img
                  src={p.image1 || download}
                  className="card-img-top"
                  alt={p.item_name}
                  style={{ height: '200px', objectFit: 'contain' }}
                  onError={(e) => {
                    e.currentTarget.src = download // fallback if image fails to load
                  }}
                />
                <div className="card-body">
                  <h6>{p.item_name}</h6>
                  <p>₹{p.mrp_price}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default SearchPage

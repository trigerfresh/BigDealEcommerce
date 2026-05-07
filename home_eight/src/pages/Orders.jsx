import React, { useEffect, useState } from 'react'

const OrdersPage = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const [currentPage, setCurrentPage] = useState(1)
  const recordPerPage = 10

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      window.location.href = '/'
    } else {
      fetchOrders()
    }
  }, [])

  const groupedOrders = Object.values(
    orders.reduce((acc, item) => {
      if (!acc[item.order_id]) {
        acc[item.order_id] = {
          ...item,
          product_names: [],
          total_qty: 0,
          total_price: 0,
        }
      }

      acc[item.order_id].product_names.push(item.product_name)
      acc[item.order_id].total_qty += Number(item.qty || 0)
      acc[item.order_id].total_price +=
        Number(item.sale_price || 0) * Number(item.qty || 0)

      return acc
    }, {}),
  )

  const fetchOrders = async () => {
    try {
      setLoading(true)

      const token = localStorage.getItem('token')

      const res = await fetch('http://localhost:2600/api/userorders', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await res.json()

      if (res.ok) {
        setOrders(data.data)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const indexOfLast = currentPage * recordPerPage
  const indexOfFirst = indexOfLast - recordPerPage
  const currentRecords = groupedOrders.slice(indexOfFirst, indexOfLast)
  const totalPages = Math.ceil(groupedOrders.length / recordPerPage)

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">My Orders</h2>

      {/* ✅ LOADING */}
      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary"></div>
        </div>
      ) : orders.length === 0 ? (
        <div className="alert alert-warning text-center">
          No orders found 😢
        </div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-striped table-hover table-bordered align-middle">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Payment</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {currentRecords.map((item, index) => (
                  <tr key={index}>
                    <td>{indexOfFirst + index + 1}</td>
                    <td>{item.order_id}</td>
                    <td>
                      <td>
                        {new Date(item.order_date).toLocaleDateString()} <br />
                        <small style={{ color: 'gray' }}>
                          {new Date(item.order_date).toLocaleTimeString()}
                        </small>
                      </td>
                    </td>
                    <td>
                      {' '}
                      {item.product_names.map((name, i) => (
                        <div key={i}>• {name}</div>
                      ))}
                    </td>
                    <td>
                      <b>₹{(item.total_price * 1.18).toFixed(2)}</b>
                    </td>
                    <td>{item.total_qty}</td>{' '}
                    <td>
                      <span className="badge bg-info text-dark">
                        {item.payment_mode}
                      </span>
                    </td>
                    <td>
                      {item.approved === 'Yes' ? (
                        <span className="badge bg-success">Approved</span>
                      ) : (
                        <span className="badge bg-warning text-dark">
                          Pending
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ✅ Pagination UI */}
          <nav>
            <ul className="pagination justify-content-center m-3">
              {/* Previous */}
              <li
                className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
              </li>

              {/* Page Numbers */}
              {[...Array(totalPages)].map((_, i) => (
                <li
                  key={i}
                  className={`page-item ${
                    currentPage === i + 1 ? 'active' : ''
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}

              {/* Next */}
              <li
                className={`page-item ${
                  currentPage === totalPages ? 'disabled' : ''
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </>
      )}
    </div>
  )
}

export default OrdersPage

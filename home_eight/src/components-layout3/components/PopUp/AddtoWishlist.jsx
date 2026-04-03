import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

import noImage from '/assets/img/sof.png'
import Footer from '../Header/Footer'
import HeaderWarper from '../Header/HeaderWarper'

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([])

  const fetchWishlist = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'))
      const sessionId = localStorage.getItem('sessionId')

      let params = {}

      if (user && user._id) params.userId = user._id
      else if (sessionId) params.sessionId = sessionId

      const res = await axios.get(`${BASE_URL}/wishlist/list`, { params })
      setWishlist(res.data.data)
    } catch (error) {
      console.log('Wishlist Error:', error)
    }
  }

  useEffect(() => {
    fetchWishlist()
  }, [])

  const removeItem = async (wishlistId) => {
    try {
      await axios.delete(`${BASE_URL}/wishlist/remove/${wishlistId}`)
      fetchWishlist()
    } catch (error) {
      console.error(error)
    }
  }

  const getImage = (img) => {
    if (!img || img.trim() === '') return noImage
    return img.replace(/\\/g, '/')
  }

  return (
    <>
      <HeaderWarper />

      <section className="wishlist-section">
        <div className="container">
          {/* HEADER ROW */}
          {/* HEADER ROW */}
          <div className="wishlist-header">
            <div className="wishlist-title-wrapper">
              <h3 className="wishlist-title">My Wishlist</h3>
            </div>

            <div className="wishlist-breadcrumb">
              <Link to="/layout3">Home</Link>
              <span>&gt;</span>
              <Link
                to="/layout3/child-category/:id
              "
              >
                Products
              </Link>
              <span>&gt;</span>
              <span className="active">Wishlist</span>
            </div>
          </div>

          {/* PRODUCT GRID */}

          {wishlist.length === 0 ? (
            <div className="empty-wishlist">
              <p>Your wishlist is empty</p>
            </div>
          ) : (
            <div className="row g-4">
              {wishlist
                .filter((item) => item.productId)
                .map((item) => (
                  <div className="col-md-3 col-sm-6" key={item._id}>
                    <div className="wishlist-card">
                      <div className="wishlist-img">
                        <img
                          src={getImage(item.productId?.image1)}
                          alt={item.productId?.itemName}
                          onError={(e) => (e.target.src = noImage)}
                        />
                      </div>

                      <div className="wishlist-body">
                        <h6>{item.productId?.itemName}</h6>

                        <button
                          className="remove-btn"
                          onClick={() => removeItem(item._id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </section>

      <Footer />

      <style>{`

/* PAGE */

.wishlist-section{
background:#f6f7fb;
padding:40px 0 80px;
min-height:70vh;
}

/* HEADER */

.wishlist-header{
position:relative;
display:flex;
align-items:center;
margin-bottom:35px;
}

/* CENTER TITLE */

.wishlist-title-wrapper{
position:absolute;
left:50%;
transform:translateX(-50%);
}

.wishlist-title{
font-size:28px;
font-weight:700;
margin:0;
}

/* BREADCRUMB RIGHT */

.wishlist-breadcrumb{
margin-left:auto;
font-size:14px;
color:#777;
}

.wishlist-breadcrumb a{
text-decoration:none;
color:#007bff;  
margin:0 5px;
}

.wishlist-breadcrumb span{
margin:0 4px;
}

.wishlist-breadcrumb .active{
font-weight:600;
}
/* CARD */

.wishlist-card{
background:#fff;
border-radius:12px;
overflow:hidden;
border:1px solid #eee;
transition:0.3s;
text-align:center;
}

.wishlist-card:hover{
transform:translateY(-6px);
box-shadow:0 18px 30px rgba(0,0,0,0.12);
}

/* IMAGE */

.wishlist-img{
height:200px;
background:#fafafa;
display:flex;
align-items:center;
justify-content:center;
padding:15px;
border-bottom:1px solid #eee;
}

.wishlist-img img{
max-width:100%;
max-height:100%;
object-fit:contain;
transition:0.3s;
}

.wishlist-card:hover img{
transform:scale(1.08);
}

/* BODY */

.wishlist-body{
padding:15px;
}

.wishlist-body h6{
font-weight:600;
min-height:40px;
color:#444;
}

/* BUTTON */

.remove-btn{
margin-top:10px;
background:#ff4d4f;
border:none;
color:#fff;
padding:8px 18px;
border-radius:20px;
cursor:pointer;
transition:0.3s;
}

.remove-btn:hover{
background:#e63946;
}

/* EMPTY */

.empty-wishlist{
text-align:center;
padding:80px 0;
color:#777;
font-size:16px;
}

`}</style>
    </>
  )
}

export default WishlistPage

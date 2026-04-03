import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

// ✅ BASE URLS
const API_URL = 'http://localhost:2600/api'
const IMAGE_BASE_URL = 'https://orozone.in/uatcms/'

import noImage from '/assets/img/sof.png'

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([])

  // ✅ FETCH WISHLIST
  const fetchWishlist = async () => {
    try {
      const token = localStorage.getItem('token')

      const res = await axios.get(`${API_URL}/wishlist`, {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      })

      if (res.data.success) {
        setWishlist(res.data.data)
      }
    } catch (error) {
      console.log('Wishlist Error:', error)
    }
  }

  useEffect(() => {
    fetchWishlist()
  }, [])

  // ✅ REMOVE ITEM
  const removeItem = async (id) => {
    try {
      await axios.delete(`${API_URL}/wishlist/${id}`)
      fetchWishlist()
    } catch (error) {
      console.error(error)
    }
  }

  // ✅ IMAGE FIX
  const getImage = (img) => {
    if (!img || img.trim() === '') return noImage

    if (img.startsWith('http')) return img

    return IMAGE_BASE_URL + img.replace(/\\/g, '/')
  }

  return (
    <>
      <section className="wishlist-section">
        <div className="container">
          {/* HEADER */}
          <div className="wishlist-header">
            <div className="wishlist-title-wrapper">
              <h3 className="wishlist-title">My Wishlist</h3>
            </div>

            <div className="wishlist-breadcrumb">
              <Link to="/">Home</Link>
              <span>&gt;</span>
              <span className="active">Wishlist</span>
            </div>
          </div>

          {/* EMPTY */}
          {wishlist.length === 0 ? (
            <div className="empty-wishlist">
              <p>Your wishlist is empty 😢</p>
            </div>
          ) : (
            <div className="row g-4">
              {wishlist.map((item) => (
                <div className="col-md-3 col-sm-6" key={item.id}>
                  <div className="wishlist-card">
                    {/* IMAGE */}
                    <div className="wishlist-img">
                      <img
                        src={getImage(item.image1)}
                        alt={item.item_name}
                        onError={(e) => (e.target.src = noImage)}
                      />
                    </div>

                    {/* BODY */}
                    <div className="wishlist-body">
                      <h6>{item.item_name}</h6>

                      <p className="price">₹{item.unit_price}</p>

                      <button
                        className="remove-btn"
                        onClick={() => removeItem(item.id)}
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

      {/* ✅ FULL CSS */}
      <style>{`

      .wishlist-section{
        background:#f6f7fb;
        padding:40px 0 80px;
        min-height:70vh;
      }

      .wishlist-header{
        position:relative;
        display:flex;
        align-items:center;
        margin-bottom:35px;
      }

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

      /* CARD FIX */
      .wishlist-card{
        background:#fff;
        border-radius:12px;
        overflow:hidden;
        border:1px solid #eee;
        transition:0.3s;
        text-align:center;
        height:100%;
        display:flex;
        flex-direction:column;
      }

      .wishlist-card:hover{
        transform:translateY(-6px);
        box-shadow:0 18px 30px rgba(0,0,0,0.12);
      }

      /* IMAGE FIX (IDENTICAL SIZE) */
      .wishlist-img{
        width:100%;
        height:200px;
        background:#fafafa;
        display:flex;
        align-items:center;
        justify-content:center;
        padding:10px;
        overflow:hidden;
      }

      .wishlist-img img{
        width:100%;
        height:100%;
        object-fit:contain; /* 🔥 change to cover if needed */
        transition:0.3s;
      }

      .wishlist-card:hover img{
        transform:scale(1.05);
      }

      /* BODY FIX */
      .wishlist-body{
        padding:15px;
        flex:1;
        display:flex;
        flex-direction:column;
        justify-content:space-between;
      }

      .wishlist-body h6{
        font-weight:600;
        min-height:40px;
        color:#444;
      }

      .price{
        margin:5px 0;
        color:#888;
      }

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

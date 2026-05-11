import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const BlogDetails = () => {
  const { id } = useParams()

  const [blog, setBlog] = useState(null)

  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    phone: '',
    comment: '',
  })

  useEffect(() => {
    fetchBlog()
  }, [])

  const fetchBlog = async () => {
    try {
      const res = await axios.get(`http://localhost:2600/api/blog/${id}`)

      if (res.data.success) {
        setBlog(res.data.message)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const payload = {
        blog_id: id,
        fullname: formData.fullname,
        email: formData.email,
        url: formData.phone,
        comment: formData.comment,
      }

      const res = await axios.post(
        'http://localhost:2600/api/blog-comment',
        payload,
      )

      if (res.data.success) {
        alert('Comment Added Successfully')

        setFormData({
          fullname: '',
          email: '',
          phone: '',
          comment: '',
        })
      }
    } catch (error) {
      console.log(error)
    }
  }

  if (!blog) return <h3>Loading...</h3>

  return (
    <section className="section-big-py-space">
      <div className="custom-container">
        <div className="row">
          <div className="col-lg-12">
            <img
              src={blog.url}
              className="img-fluid w-100"
              alt={blog.blog_title}
              style={{
                maxHeight: '450px',
                objectFit: 'cover',
              }}
            />

            <h2 className="mt-3">{blog.blog_title}</h2>

            <p>
              <strong>Author:</strong> {blog.author}
            </p>

            <p>{blog.blog_description}</p>
          </div>
        </div>

        {/* Comment Form */}

        <div className="row mt-5">
          <div className="col-lg-8">
            <div className="theme-card">
              <h3 className="mb-4">Leave a Comment</h3>

              <form onSubmit={handleSubmit}>
                <div className="form-group mb-3">
                  <input
                    type="text"
                    name="fullname"
                    className="form-control"
                    placeholder="Full Name"
                    value={formData.fullname}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group mb-3">
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group mb-3">
                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group mb-3">
                  <textarea
                    name="comment"
                    className="form-control"
                    rows="5"
                    placeholder="Write Comment"
                    value={formData.comment}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button className="btn btn-normal" type="submit">
                  Submit Comment
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BlogDetails

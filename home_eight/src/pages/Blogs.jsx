import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Blogs = () => {
  const [recentBlogs, setRecentBlogs] = useState([])
  const [blogs, setBlogs] = useState([])

  useEffect(() => {
    fetchRecentBlogs()
  }, [])

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchRecentBlogs = async () => {
    try {
      const res = await axios.get('http://localhost:2600/api/recentBlogs')

      if (res.data.success) {
        setRecentBlogs(res.data.message)
      }
    } catch (error) {
      console.log('Error fetching recent blogs:', error)
    }
  }

  const fetchBlogs = async () => {
    try {
      const res = await axios.get('http://localhost:2600/api/blogs')

      if (res.data.success) {
        setBlogs(res.data.message)
      }
    } catch (error) {
      console.log('Error fetching recent blogs:', error)
    }
  }

  return (
    <section className="section-big-py-space blog-page ratio2_3">
      <div className="custom-container">
        <div className="row">
          <div className="col-xl-3 col-lg-4 col-md-5">
            <div className="blog-sidebar">
              <div className="theme-card">
                <h4>Recent Blog</h4>

                <ul className="recent-blog">
                  {recentBlogs.map((blog) => (
                    <li key={blog.id}>
                      <div className="media">
                        <Link to={`/blog/${blog.id}`}>
                          <img
                            className="img-fluid"
                            src={blog.url}
                            alt={blog.blog_title}
                            style={{
                              width: '80px',
                              height: '80px',
                              objectFit: 'cover',
                            }}
                          />
                        </Link>

                        <div className="media-body align-self-center">
                          <Link to={`/blog/${blog.id}`}>
                            <h6>{blog.blog_title}</h6>

                            <p style={{ fontSize: '13px', margin: 0 }}>
                              {blog.created_on}
                            </p>
                          </Link>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="theme-card">
                <h4>Popular Blog</h4>
                <ul className="popular-blog">
                  <li>
                    {recentBlogs.map((blog) => (
                      <li key={blog.id}>
                        <div className="media">
                          <Link to={`/blog/${blog.id}`}>
                            <img
                              className="img-fluid"
                              src={blog.url}
                              alt={blog.blog_title}
                              style={{
                                width: '80px',
                                height: '80px',
                                objectFit: 'cover',
                              }}
                            />
                          </Link>

                          <div className="media-body align-self-center ps-2">
                            <Link to={`/blog/${blog.id}`}>
                              <h6>{blog.blog_title}</h6>

                              <p style={{ fontSize: '13px', margin: 0 }}>
                                {blog.created_on}
                              </p>
                            </Link>
                          </div>
                        </div>
                      </li>
                    ))}
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-xl-9 col-lg-8 col-md-7 order-sec">
            {blogs.map((blog) => (
              <div className="row blog-media" key={blog.id}>
                <div className="col-xl-6">
                  <div className="blog-left">
                    <Link to={`/blog/${blog.id}`}>
                      <img
                        src={blog.url}
                        className="img-fluid"
                        alt={blog.blog_title}
                        style={{
                          width: '100%',
                          height: '250px',
                          objectFit: 'cover',
                        }}
                      />
                    </Link>

                    <div className="label-block">
                      <div className="date-label">{blog.start_date}</div>
                    </div>
                  </div>
                </div>

                <div className="col-xl-6">
                  <div className="blog-right">
                    <div>
                      <Link to={`/blog/${blog.id}`}>
                        <h4>{blog.blog_title}</h4>
                      </Link>

                      <ul className="post-social">
                        <Link to={`/blog/${blog.id}`}>
                          <li>Posted By : {blog.author}</li>
                        </Link>
                      </ul>

                      <Link to={`/blog/${blog.id}`}>
                        <p>{blog.blog_description}</p>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Blogs

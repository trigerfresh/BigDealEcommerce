import sql from 'mssql'
import db from '../config/database.js'

const removeHtmlTags = (text) => {
  return text ? text.replace(/<[^>]*>/g, '') : ''
}

export const getBlogs = async (req, res) => {
  try {
    const query = `SELECT * from blogs`

    const result = await db.executeQuery(query)
    const cleanBlogs = result.map((blog) => ({
      ...blog,
      description: removeHtmlTags(blog.description),
    }))
    res.json({
      success: true,
      message: cleanBlogs,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
    })
  }
}

export const recentBlogs = async (req, res) => {
  try {
    const query = `SELECT TOP 3 * from blogs ORDER BY NEWID()`

    const result = await db.executeQuery(query)
    const cleanBlogs = result.map((blog) => ({
      ...blog,
      description: removeHtmlTags(blog.description),
    }))
    res.json({
      success: true,
      message: cleanBlogs,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
    })
  }
}

export const getSingleBlog = async (req, res) => {
  try {
    const { id } = req.params

    const query = `
      SELECT *
      FROM blogs
      WHERE id = ${id}
    `

    const result = await db.executeQuery(query)
    const blog = {
      ...result[0],
      description: removeHtmlTags(result[0].description),
    }

    res.json({
      success: true,
      message: blog,
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      success: false,
      message: 'Server Error',
    })
  }
}

export const saveBlogComment = async (req, res) => {
  try {
    const { blog_id, fullname, email, url, comment } = req.body

    const query = `
      INSERT INTO blog_comment
      (
        blog_id,
        fullname,
        email,
        url,
        comment,
        created_on,
        created_by,
        active
      )
      VALUES
      (
        '${blog_id}',
        '${fullname}',
        '${email}',
        '${url}',
        '${comment}',
        GETDATE(),
        'user',
        'Y'
      )
    `

    await db.executeQuery(query)

    res.json({
      success: true,
      message: 'Comment Added Successfully',
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      success: false,
      message: 'Server Error',
    })
  }
}

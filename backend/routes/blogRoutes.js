import express from 'express'
import {
  getBlogs,
  getSingleBlog,
  recentBlogs,
  saveBlogComment,
} from '../controller/blogsController.js'

const router = express.Router()

router.get('/blogs', getBlogs)
router.get('/recentBlogs', recentBlogs)
router.get('/blog/:id', getSingleBlog)
router.post('/blog-comment', saveBlogComment)

export default router

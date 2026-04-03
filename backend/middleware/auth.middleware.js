import jwt from 'jsonwebtoken'

export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader) {
      return res.status(401).json({
        message: 'No token provided',
      })
    }

    const token = authHeader.split(' ')[1]

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    req.user = decoded

    next()
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid token',
    })
  }
}

export const authMiddlewareOptional = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    // ✅ No token → guest user allow
    if (!authHeader) {
      return next()
    }

    const token = authHeader.split(' ')[1]

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    req.user = decoded

    return next() // ✅ only once
  } catch (err) {
    // ✅ invalid token → treat as guest
    return next()
  }
}

import jwt from "jsonwebtoken";
const JWT_KEY = process.env.JWT_SECRET;

const userAuth = async (req, res, next) => {
  const { admintoken } = req.cookies;

  if (!admintoken) {
    return res.json({ sucess: false, message: "Not Authorized. Login Again" });
  }
  try {
    const tokenDecode = jwt.verify(admintoken, JWT_KEY);
    if (tokenDecode.id) {
      req.user = { adminId: tokenDecode.id };
    } else {
      return res.json({
        success: false,
        message: "Not Authorized. Login Again",
      });
    }

    next();
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export default userAuth;

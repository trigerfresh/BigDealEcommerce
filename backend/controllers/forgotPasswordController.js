import User from "../modules/user.js";
import ForgotPasswordOtp from "../modules/forgotPasswordOtp.js";
import sendEmail from "../utils/sendEmail.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import session from "../modules/session.js";
import AdminSchema from "../modules/admin.js";
const JWT_KEY = process.env.JWT_SECRET;

// REGISTER
export const register = async (req, res) => {
  try {
    const { fullname, email, password, companyId, createdBy } = req.body;

    if (!fullname || !email || !password || !companyId) {
      return res.status(400).json({ message: "All fields required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // ❌ No manual hashing here
    // Model pre-save hook will hash password automatically

    const newUser = await User.create({
      fullname,
      email: email.toLowerCase(),
      password,
      companyId,
      ...(createdBy ? { createdBy } : {}),
    });

    res.json({
      message: "User registered successfully",
      user: newUser,
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // console.log(email, password);
    // Check user exists
    const user = await AdminSchema.findOne({ email, active: "1" });
    // console.log(user);
    if (!user) {
      return res.json({ success: false, message: "Email not found!" });
    }

    // Check password
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.json({ success: false, message: "Wrong password!" });
    }

    // Create token
    const token = jwt.sign({ id: user._id, email: user.email }, JWT_KEY, {
      expiresIn: "1d",
    });

    // ⭐ Save userId in session
    req.session.userId = user._id;

    res.clearCookie("admintoken");
    // Set cookie
    res.cookie("admintoken", token, {
      httpOnly: true,
      secure: false, // change to true on production HTTPS
      sameSite: "lax",
    });
    // console.log(token);
    res.json({
      success: true,
      message: "Login successful",
      token: token,
      user: {
        id: user._id,
        email: user.email,
        fullname: user.fullname,
        phone: user.phone,
        address: user.address,
        city: user.city,
        pincode: user.pincode,
        role: user.role,
        companyId: user.companyId,
        img: user.img,
      },
    });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Server error" });
  }
};
// FORGOT PASSWORD - send OTP
export const requestOtp = async (req, res) => {
  try {
    const { email } = req.body;

    console.log("Email received:", email);

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // 🔴 CHECK IF OTP ALREADY EXISTS
    const existingOtp = await ForgotPasswordOtp.findOne({ email });

    if (existingOtp && existingOtp.expiresAt > new Date()) {
      return res.status(400).json({
        message: "OTP already sent. Please wait before requesting again.",
      });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await ForgotPasswordOtp.create({
      email,
      otp,
      expiresAt,
    });

    await sendEmail({
      to: email,
      subject: "OTP for Password Reset",
      text: `Your OTP is ${otp}. It expires in 5 minutes.`,
    });

    res.json({ message: "OTP sent to email" });
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({ message: err.message });
  }
};
// RESET PASSWORD
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const otpRecord = await ForgotPasswordOtp.findOne({ email, otp });
    if (!otpRecord) return res.status(400).json({ message: "Invalid OTP" });
    if (otpRecord.expiresAt < new Date())
      return res.status(400).json({ message: "OTP expired" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await User.findOneAndUpdate({ email }, { password: hashedPassword });
    await ForgotPasswordOtp.deleteMany({ email });

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

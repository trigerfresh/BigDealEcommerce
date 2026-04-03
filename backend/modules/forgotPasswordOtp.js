import mongoose from "mongoose";

const forgotPasswordOtpSchema = new mongoose.Schema({
  email: { type: String, required: true, lowercase: true },
  otp: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("ForgotPasswordOtp", forgotPasswordOtpSchema);

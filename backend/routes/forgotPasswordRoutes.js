import express from "express";
import {
  login,
  register,
  requestOtp,
  resetPassword,
} from "../controllers/forgotPasswordController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", requestOtp);
router.post("/reset-password", resetPassword);

export default router;

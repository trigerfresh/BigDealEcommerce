import express from "express";
import {
  addToWishlist,
  getWishlist,
  removeWishlistItem,
} from "../controllers/wishlistController.js";

const router = express.Router();

router.post("/add", addToWishlist);
router.get("/list", getWishlist);
router.delete("/remove/:wishlistId", removeWishlistItem);

export default router;

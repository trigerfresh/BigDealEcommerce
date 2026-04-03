import express from "express";
import { createSession } from "../controllers/sessionController.js";
const router = express.Router();

router.post("/create-session", createSession);
export default router;

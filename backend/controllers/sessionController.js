import { UAParser } from "ua-parser-js";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import Session from "../modules/session.js";

export const createSession = async (req, res) => {
  try {
    // ⭐ Check existing session from header
    let sessionId = req.headers["session-id"];

    let userId = null;

    try {
      const token = req.cookies?.admintoken;
      // console.log(token);
      if (token) {
        const decoded = jwt.verify(token, JWT_KEY);
        userId = decoded.id;
      }
    } catch (err) {
      console.log("Token decode failed");
    }

    // console.log("USER ID:", userId);

    if (sessionId) {
      const existingSession = await Session.findOne({ sessionId });

      if (existingSession) {
        existingSession.lastActivity = new Date();
        if (userId) {
          existingSession.userId = userId;
        }
        await existingSession.save();

        return res.status(200).json({
          success: true,
          sessionId: existingSession.sessionId,
          userId: existingSession.userId,
          lastActivity: existingSession.lastActivity,
          serverTime: new Date().toISOString(),
          message: "Returning user session updated",
        });
      }
    }

    // ⭐ Detect IP
    let ip =
      req.headers["cf-connecting-ip"] ||
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.headers["x-real-ip"] ||
      req.socket.remoteAddress ||
      req.ip ||
      "unknown";

    // Fix IPv6
    if (ip?.startsWith("::ffff:")) {
      ip = ip.replace("::ffff:", "");
    }

    if (ip === "::1") {
      ip = "127.0.0.1";
    }

    // If local get real internet IP
    if (ip === "127.0.0.1") {
      try {
        const ipRes = await axios.get("https://api.ipify.org?format=json");
        ip = ipRes.data.ip;
      } catch (err) {
        console.log("Public IP fetch failed");
      }
    }

    // ⭐ Detect device/browser
    const parser = new UAParser(req.headers["user-agent"] || "");
    const result = parser.getResult();

    const deviceType = result.device.type || "desktop";

    const deviceName =
      result.device.vendor && result.device.model
        ? `${result.device.vendor} ${result.device.model}`
        : deviceType;

    let location = "Unknown";

    try {
      let publicIP = ip;

      if (ip === "127.0.0.1") {
        const ipRes = await axios.get("https://api.ipify.org?format=json");
        publicIP = ipRes.data.ip;
      }

      const geo = await axios.get(`http://ip-api.com/json/${publicIP}`);

      if (geo.data.status === "success") {
        location = `${geo.data.city}, ${geo.data.country}`;
        ip = publicIP;
      }
    } catch (err) {
      console.log("Location fetch failed");
    }

    // ⭐ Create new session
    sessionId = uuidv4();
    const newSession = await Session.create({
      sessionId,
      userId,
      ipAddress: ip,
      location,
      browser: `${result.browser.name || "Unknown"} ${result.browser.version || ""}`,
      os: `${result.os.name || "Unknown"} ${result.os.version || ""}`,
      device: deviceName,
      lastActivity: new Date(),
    });

    const createdAtIST = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    });

    res.status(201).json({
      success: true,
      sessionId: newSession.sessionId,
      ipAddress: ip,
      location,
      createdAt: createdAtIST,
      message: "New session created",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

import OfferBannerSchema from "../modules/offerBanner.js";
import Counter from "../modules/counter.js";
import { basePath } from "../utils/basePath.js";

const createNewOfferBanner = async (req, res) => {
  try {
    const {
      bannerTitle,
      bannerSortOrder,
      bannerURL,
      SelectedValues,
      bannerDisplay,
      applicableForMob,
      position,
    } = req.body;

    console.log(
      bannerTitle,
      bannerSortOrder,
      bannerURL,
      SelectedValues,
      bannerDisplay,
      applicableForMob,
      position,
    );
    let cleanPath;
    if (req.file) {
      const imageFilePath = req.file ? req.file.path : null;
      cleanPath = imageFilePath?.replace(basePath, "") || null;
    }
    const counter = await Counter.findOneAndUpdate(
      { name: "offerbanner_id" },
      { $inc: { seq: 10 } },
      { new: true, upsert: true },
    );

    const newOfferBanner = new OfferBannerSchema({
      id: counter.seq,
      title: bannerTitle,
      image: cleanPath,
      url: bannerURL,
      sortOrder: bannerSortOrder,
      pageType: JSON.parse(SelectedValues || "[]"),
      display: bannerDisplay,
      applicableForMob,
      position,
    });

    await newOfferBanner.save();

    res.status(200).json({ success: true, message: "New Banner created" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getActiveOfferBanners = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await OfferBannerSchema.countDocuments({ active: "1" });

    const allOfferBanners = await OfferBannerSchema.find({ active: "1" })
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 }) // 👈 Optional sorting (if you want)
      .exec();

    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit);
    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: allOfferBanners,
    });
  } catch (err) {
    console.log(err);
  }
};

const getRestoreOfferBanners = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await OfferBannerSchema.countDocuments({ active: "0" });

    const allOfferBanners = await OfferBannerSchema.find({ active: "0" })
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 }) // 👈 Optional sorting (if you want)
      .exec();

    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit);
    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: allOfferBanners,
    });
  } catch (err) {
    console.log(err);
  }
};

const getOfferBannerDetails = async (req, res) => {
  try {
    const OfferBannerId = req.query.OfferBannerId;
    if (!OfferBannerId) {
      return res
        .status(404)
        .json({ success: false, message: "Banner Id Not Defined" });
    }
    const findOfferBanner = await OfferBannerSchema.findOne({
      id: OfferBannerId,
    });
    if (!findOfferBanner) {
      return res
        .status(404)
        .json({ success: false, message: "Banner Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Banner Found", findOfferBanner });
  } catch (err) {
    console.log(err);
  }
};

const updateOfferBannerData = async (req, res) => {
  try {
    const { OfferBannerId } = req.body;

    if (!OfferBannerId) {
      return res
        .status(400)
        .json({ success: false, message: "Banner ID is required" });
    }

    const {
      bannerTitle,
      bannerSortOrder,
      bannerURL,
      SelectedValues,
      activeBanner,
    } = req.body;

    const updateData = {};

    if (bannerTitle) updateData.title = bannerTitle;
    if (bannerURL) updateData.url = bannerURL;
    if (bannerSortOrder) updateData.sortOrder = bannerSortOrder;
    if (activeBanner) updateData.active = activeBanner;
    if (SelectedValues) {
      try {
        updateData.pageType = JSON.parse(SelectedValues);
      } catch {
        updateData.pageType = SelectedValues;
      }
    }

    const imageFilePath = req.file ? req.file.path : null;

    let cleanPath;
    if (req.file) {
      const imageFilePath = req.file ? req.file.path : null;
      cleanPath = imageFilePath?.replace(basePath, "") || null;
    }
    updateData.image = cleanPath;

    const findOfferBanner = await OfferBannerSchema.findOneAndUpdate(
      { id: OfferBannerId },
      { $set: updateData },
      { new: true },
    );

    if (!findOfferBanner) {
      return res
        .status(404)
        .json({ success: false, message: "Banner not found" });
    }

    res.status(200).json({
      success: true,
      message: "Banner updated successfully",
      data: findOfferBanner,
    });
  } catch (err) {
    console.error("Update Banner Error:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

const deleteOfferBanner = async (req, res) => {
  try {
    const OfferBannerId = req.query.OfferBannerId;
    console.log(OfferBannerId);
    if (!OfferBannerId) {
      return res
        .status(404)
        .json({ success: false, message: "Banner id was Not Defined" });
    }
    const findOfferBanner = await OfferBannerSchema.findOneAndUpdate(
      { id: OfferBannerId },
      { $set: { active: "0" } },
      { new: true },
    );

    if (!findOfferBanner) {
      return res
        .status(404)
        .json({ success: false, message: "Banner Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Banner Deleted Successsfully" });
  } catch (err) {
    console.log(err);
  }
};

const searchActiveOfferBanners = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          title: { $regex: query, $options: "i" },
          active: "1",
        },
      ];
    }
    const getData = await OfferBannerSchema.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
const searchRestoreOfferBanners = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          title: { $regex: query, $options: "i" },
          active: "0",
        },
      ];
    }
    const getData = await OfferBannerSchema.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export {
  createNewOfferBanner,
  getActiveOfferBanners,
  getRestoreOfferBanners,
  getOfferBannerDetails,
  updateOfferBannerData,
  deleteOfferBanner,
  searchActiveOfferBanners,
  searchRestoreOfferBanners,
};

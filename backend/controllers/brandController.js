import BrandSchema from "../modules/brand.js";
import Counter from "../modules/counter.js";
import { basePath } from "../utils/basePath.js";

const createNewBrand = async (req, res) => {
  try {
    const { brandName, sortOrder } = req.body;

    const logoPath = req.files.brandLogo[0].path;
    const bannerPath = req.files.brandBanner[0].path;

    const cleanLogoPath = logoPath?.replace(basePath, "");
    const cleanBannerPath = bannerPath?.replace(basePath, "");

    const counter = await Counter.findOneAndUpdate(
      { name: "brand_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );
    const newBrand = new BrandSchema({
      id: counter.seq,
      brand_name: brandName,
      sort_order: sortOrder,
      brand_logo: cleanLogoPath,
      brand_banner: cleanBannerPath,
    });

    await newBrand.save();

    res.json({ success: true, message: "New Barnd Created" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

const getActiveBrands = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await BrandSchema.countDocuments({ active: "1" });

    const allBrands = await BrandSchema.find({ active: "1" })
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
      data: allBrands,
    });
  } catch (err) {
    console.log(err);
  }
};

const getRestoreBrands = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await BrandSchema.countDocuments({ active: "0" });

    const allBrands = await BrandSchema.find({ active: "0" })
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
      data: allBrands,
    });
  } catch (err) {
    console.log(err);
  }
};

const getBrandDetails = async (req, res) => {
  try {
    const brandId = req.query.brandId;
    if (!brandId) {
      return res
        .status(404)
        .json({ success: false, message: "Banner Id Not Defined" });
    }
    const findBrand = await BrandSchema.findOne({ id: brandId });
    if (!findBrand) {
      return res
        .status(404)
        .json({ success: false, message: "Banner Not Found" });
    }
    res.status(200).json({ success: true, message: "Banner Found", findBrand });
  } catch (err) {
    console.log(err);
  }
};

const updateBrandData = async (req, res) => {
  try {
    const { brandName, sortOrder, brandId, active } = req.body;

    console.log(brandId, active);

    if (!brandId) {
      return res
        .status(400)
        .json({ success: false, message: "Brand ID is required" });
    }

    const updateData = {};

    updateData.active = active;

    if (typeof brandName === "string" && brandName.trim() !== "") {
      updateData.brand_name = brandName.trim();
    }

    if (sortOrder !== undefined && sortOrder !== null) {
      updateData.sort_order = Number(sortOrder) || 0;
    }

    // Handle files safely
    if (req.files?.brandLogo?.length) {
      const logoPath = req.files.brandLogo[0].path;
      updateData.brand_logo = cleanFilePath(logoPath);
    }

    if (req.files?.brandBanner?.length) {
      const bannerPath = req.files.brandBanner[0].path;
      updateData.brand_banner = cleanFilePath(bannerPath);
    }

    if (Object.keys(updateData).length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "Nothing to update" });
    }

    const updatedBrand = await BrandSchema.findOneAndUpdate(
      { id: brandId },
      { $set: updateData },
      { new: true },
    );

    if (!updatedBrand) {
      return res
        .status(404)
        .json({ success: false, message: "Brand not found" });
    }

    res.status(200).json({
      success: true,
      message: "Brand updated successfully",
      data: updatedBrand,
    });
  } catch (err) {
    console.error("Update Brand Error:", err);
    res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
    });
  }
};

function cleanFilePath(path) {
  if (!path) return path;
  return path.replace(basePath, "");
}

const deleteBrand = async (req, res) => {
  try {
    const brandId = req.query.brandId;
    console.log(brandId);
    if (!brandId) {
      return res
        .status(404)
        .json({ success: false, message: "Brand id was Not Defined" });
    }
    const findBanner = await BrandSchema.findOneAndUpdate(
      { id: brandId },
      { $set: { active: "0" } },
      { new: true },
    );

    if (!findBanner) {
      return res
        .status(404)
        .json({ success: false, message: "Brand Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Brand Deleted Successsfully" });
  } catch (err) {
    console.log(err);
  }
};

const searchActiveBrands = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          brand_name: { $regex: query, $options: "i" },
          active: "1",
        },
      ];
    }
    const getData = await BrandSchema.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
const searchRestoreBrands = async (req, res) => {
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
    const getData = await BrandSchema.find(filter).limit(50);

    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export {
  createNewBrand,
  getActiveBrands,
  getRestoreBrands,
  getBrandDetails,
  updateBrandData,
  deleteBrand,
  searchActiveBrands,
  searchRestoreBrands,
};

import DesignTypeSchema from "../modules/designType.js";
import Counter from "../modules/counter.js";

// const insertData = async (req, res) => {
//   try {
//     const { adminId } = req.user;
//     console.log(adminId);

//     res.json({ success: true, message: "DesignType" });
//   } catch (err) {
//     console.log(err);
//   }
// };

const getActiveDesignType = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await DesignTypeSchema.countDocuments({ active: "1" });

    const getData = await DesignTypeSchema.find({ active: "1" })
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
      data: getData,
    });
  } catch (err) {
    console.log(err);
  }
};

const getRestoreDesignType = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await DesignTypeSchema.countDocuments({ active: "0" });

    const getData = await DesignTypeSchema.find({ active: "0" })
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
      data: getData,
    });
  } catch (err) {
    console.log(err);
  }
};

// CREATE
const createDesignType = async (req, res) => {
  try {
    const { name, hsnCode, groupName, sortOrder, isAvailable } = req.body;

    if (!name || !hsnCode || !groupName) {
      return res
        .status(400)
        .json({ success: false, message: "Missing fields" });
    }
    const counter = await Counter.findOneAndUpdate(
      { name: "designtype_id" },
      { $inc: { seq: 11 } },
      { new: true, upsert: true },
    );
    const newItem = await DesignTypeSchema.create({
      id: counter.seq,
      name,
      hsnCode,
      groupName,
      sortOrder,
    });

    res.status(201).json({ success: true, data: newItem });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getDesignTypeDetails = async (req, res) => {
  try {
    const designTypeId = req.query.designTypeId;
    const item = await DesignTypeSchema.findOne({ id: designTypeId });
    if (!item)
      return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};

const updateDesignType = async (req, res) => {
  try {
    const {
      name,
      hsnCode,
      groupName,
      sortOrder,
      isAvailable,
      active,
      designTypeId,
    } = req.body;
    const update = {
      name,
      hsnCode,
      groupName,
      sortOrder,
      active,
    };
    const updated = await DesignTypeSchema.findOneAndUpdate(
      { id: designTypeId },
      { $set: update },
      { new: true },
    );
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};

const deleteDesignType = async (req, res) => {
  try {
    const designTypeId = req.query.designTypeId;
    if (!designTypeId) {
      return res
        .status(404)
        .json({ success: false, message: "Design Type Id Not Defined" });
    }

    const findDesginType = await DesignTypeSchema.findOneAndUpdate(
      { id: designTypeId },
      { $set: { active: "0" } },
      { new: true },
    );
    if (!findDesginType) {
      return res
        .status(404)
        .json({ success: false, message: "Design Type wass Not Found" });
    }
    res
      .status(202)
      .json({ successs: true, message: "Delete Design Type Successfully" });
  } catch (err) {
    console.log(err);
  }
};

const searchDesignTypeActive = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          name: { $regex: query, $options: "i" },
          active: "1",
        },
      ];
    }
    const getData = await DesignTypeSchema.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

const searchDesignTypeRestore = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          name: { $regex: query, $options: "i" },
          active: "0",
        },
      ];
    }
    const getData = await DesignTypeSchema.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export {
  createDesignType,
  getDesignTypeDetails,
  getActiveDesignType,
  getRestoreDesignType,
  updateDesignType,
  deleteDesignType,
  searchDesignTypeActive,
  searchDesignTypeRestore,
};

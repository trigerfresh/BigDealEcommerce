import gstRules from "../modules/gstRules.js";

const getGSTRules = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit); // default limit = 20
    const skip = (page - 1) * limit;

    const total = await gstRules.countDocuments();

    const getAllGSTRules = await gstRules.find().skip(skip).limit(limit).exec();
    console.log(getAllGSTRules, limit, skip, page);
    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit);
    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: getAllGSTRules,
    });
  } catch (err) {
    console.log(err);
  }
};

const searchGSTRules = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          category: { $regex: query, $options: "i" },
        },
      ];
    }
    const getData = await gstRules.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export { getGSTRules, searchGSTRules };

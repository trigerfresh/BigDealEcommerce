import usdPrice from "../modules/usdPrice.js";

const getUSDPriceData = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await usdPrice.countDocuments();
    const getAllUSDPriceData = await usdPrice
      .find()
      .skip(skip)
      .limit(limit)
      .exec();
    if (!getAllUSDPriceData) {
      return res
        .status(404)
        .json({ success: false, message: "Data Not Found" });
    } else {
      const totalPages = Math.ceil(total / limit);
      return res.status(200).json({
        success: true,
        page,
        limit,
        total,
        totalPages,
        data: getAllUSDPriceData,
      });
    }
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: `Server Err: ${err}` });
  }
};

const searchUSDPriceData = async (req, res) => {
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          currency: { $regex: query, $options: "i" },
        },
      ];
    }
    const getData = await usdPrice.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export { getUSDPriceData, searchUSDPriceData };

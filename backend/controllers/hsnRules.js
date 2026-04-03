import hsnSchema from "../modules/hsnSchema.js";

const getHSNRules = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit); // default limit = 20
    const skip = (page - 1) * limit;

    const total = await hsnSchema.countDocuments();

    const getAllHSN = await hsnSchema.find().skip(skip).limit(limit).exec();
    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit);
    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: getAllHSN,
    });
  } catch (err) {
    console.log(err);
  }
};

const searchHSNRules = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    console.log(typeof query);
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          hsnNumber: { $regex: Number(query), $options: Number("i") },
        },
      ];
    }
    const getData = await hsnSchema.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

const updateHSNGSTValue = async (req, res) => {
  try {
    const { hsnNumber, hsnGSTValues } = req.body;
    console.log(typeof hsnNumber, hsnGSTValues);
    const findHSN = await hsnSchema.findOneAndUpdate(
      { hsnNumber: hsnNumber },
      {
        $set: {
          maxGstPerc: hsnGSTValues[0],
          minGSTPerc: hsnGSTValues[1],
        },
      },
      { new: true },
    );

    console.log(findHSN);
    res.json({ success: true, message: "Updated Successfully", findHSN });
  } catch (err) {
    console.log(err);
  }
};

export { getHSNRules, searchHSNRules, updateHSNGSTValue };

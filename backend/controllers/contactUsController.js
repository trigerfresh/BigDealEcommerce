import contactUs from "../modules/contactUsSchema.js";

const getDataContactUs = async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;
    const filter = {};

    // ✅ Date filter using createdOn
    if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);

      // Include full end day till 23:59:59
      end.setHours(23, 59, 59, 999);

      filter.createdOn = {
        $gte: start,
        $lte: end,
      };
    }

    filter.active = "1";
    const total = await contactUs.countDocuments(filter);
    const allcontactUs = await contactUs
      .find(filter)
      .skip(skip)
      .limit(limit)
      .exec();

    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit);
    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: allcontactUs,
    });
  } catch (err) {
    console.log(err);
  }
};

const deleteMessage = async (req, res) => {
  try {
    const messageId = req.query.messageId;
    const deleteMessageById = await contactUs.findOneAndUpdate(
      {
        id: messageId,
      },
      {
        $set: {
          active: "0",
        },
      }
    );
    if (!deleteMessageById) {
      return res.status(404).json({ success: false, message: "Not Found" });
    }
    res
      .status(201)
      .json({ success: true, message: "Deleted Message Successfully" });
  } catch (err) {
    console.log(err);
  }
};

const searchContactUs = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          customerName: { $regex: query, $options: "i" },
          active: "1",
        },
      ];
    }
    const getData = await contactUs.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export { getDataContactUs, deleteMessage, searchContactUs };

import labelSchema from "../modules/labelSchema.js";

const getAllLabels = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await labelSchema.countDocuments();

    const getAllLabel = await labelSchema.find().skip(skip).limit(limit).exec();

    if (!getAllLabel) {
      return res
        .status(404)
        .json({ success: false, message: "labels Data Not Found" });
    }
    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit);
    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: getAllLabel,
    });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: `Server Error: ${err}` });
  }
};

const restoreLabel = async (req, res) => {
  try {
    const labelId = req.query.labelId;
    if (!labelId) {
      return res
        .status(404)
        .json({ success: false, message: `Server Error: ${err}` });
    }
    const updateLabel = await labelSchema.findOneAndUpdate(
      { id: labelId },
      {
        $set: {
          active: "1",
        },
      }
    );
    res
      .status(200)
      .json({ success: true, message: "Restore Successfull", updateLabel });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: `Server Error: ${err}` });
  }
};

const deleteLabel = async (req, res) => {
  try {
    const labelId = req.query.labelId;
    if (!labelId) {
      return res
        .status(404)
        .json({ success: false, message: `Server Error: ${err}` });
    }
    const updateLabel = await labelSchema.findOneAndUpdate(
      { id: labelId },
      {
        $set: {
          active: "0",
        },
      }
    );
    res
      .status(200)
      .json({ success: true, message: "Restore Successfull", updateLabel });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: `Server Error: ${err}` });
  }
};

const updateLabel = async (req, res) => {
  try {
    const labelId = req.query.labelId;
    const label = req.query.label;
    const displaytext = req.query.displaytext;
    console.log(labelId, label, displaytext);
    if (!labelId) {
      return res
        .status(404)
        .json({ success: false, message: `Server Error: ${err}` });
    }
    const updateLabel = await labelSchema.findOneAndUpdate(
      { id: labelId },
      {
        $set: {
          label: label,
          displayText: displaytext,
        },
      },
      { new: true }
    );
    res
      .status(200)
      .json({ success: true, message: "Restore Successfull", updateLabel });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: `Server Error: ${err}` });
  }
};

const searchByQuery = async (req, res) => {
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          label: { $regex: query, $options: "i" },
        },
      ];
    }
    const getData = await labelSchema.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export { getAllLabels, deleteLabel, updateLabel, restoreLabel, searchByQuery };

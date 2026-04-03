import productSuggestion from "../modules/productSuggestion.js";

const getProductSuggestion = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await productSuggestion.countDocuments({ active: "1" });

    const getAllData = await productSuggestion
      .find({ active: "1" })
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
      data: getAllData,
    });
  } catch (err) {
    console.log(err);
  }
};

const deleteProductSuggestion = async (req, res) => {
  try {
    const suggestionId = req.query.suggestionId;
    console.log(suggestionId);
    if (!suggestionId) {
      return res
        .status(404)
        .json({ success: false, message: "Suggestion id was Not Defined" });
    }
    const findSuggestion = await productSuggestion.findOneAndUpdate(
      { id: suggestionId },
      { $set: { active: "0" } },
      { new: true },
    );

    if (!findSuggestion) {
      return res
        .status(404)
        .json({ success: false, message: "Suggestion Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Suggestion Deleted Successsfully" });
  } catch (err) {
    console.log(err);
  }
};

export { getProductSuggestion, deleteProductSuggestion };

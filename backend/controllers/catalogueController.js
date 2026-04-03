import CatalogueSchema from "../modules/catalougesModule.js";
import Counter from "../modules/counter.js";

const getAllCatalogue = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await CatalogueSchema.countDocuments({ active: "1" });

    const allCatalogue = await CatalogueSchema.find({ active: "1" })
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
      data: allCatalogue,
    });
  } catch (err) {
    console.log(err);
  }
};

export { getAllCatalogue };

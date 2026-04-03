import staticPages from "../modules/staticPages.js";
import Counter from "../modules/counter.js";

const getActiveStaticPages = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await staticPages.countDocuments({ active: "1" });

    const allBanners = await staticPages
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
      data: allBanners,
    });
  } catch (err) {
    console.log(err);
  }
};

const getRestoreStaticPages = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await staticPages.countDocuments({ active: "0" });

    const allBanners = await staticPages
      .find({ active: "0" })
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
      data: allBanners,
    });
  } catch (err) {
    console.log(err);
  }
};

const createNewStaticPage = async (req, res) => {
  try {
    const { title, description, pageType, active, sortOrder, url } = req.body;
    console.log(title, description, pageType, active, sortOrder, url);

    const counter = await Counter.findOneAndUpdate(
      { name: "static_pages_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const newStaticPage = new staticPages({
      id: counter.seq,
      title,
      description,
      pageType,
      active,
      sortOrder,
      url,
    });

    await newStaticPage.save();

    if (!newStaticPage) {
      return res.status(409).json({ success: true, message: "Unsuccessfull" });
    }
    res
      .status(200)
      .json({ success: true, message: "Static Page Created Successfully" });
  } catch (err) {
    console.log(err);
  }
};

const deleteStaticPage = async (req, res) => {
  try {
    const staticPageId = req.query.staticPageId;
    console.log(staticPageId);
    if (!staticPageId) {
      return res
        .status(404)
        .json({ success: false, message: "StaticPage id was Not Defined" });
    }
    const findStaticPage = await staticPages.findOneAndUpdate(
      { id: staticPageId },
      { $set: { active: "0" } },
      { new: true }
    );

    if (!findStaticPage) {
      return res
        .status(404)
        .json({ success: false, message: "StaticPage Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "StaticPage Deleted Successsfully" });
  } catch (err) {
    console.log(err);
  }
};

const updateStaticPage = async (req, res) => {
  try {
    const { id, title, description, pageType, active, sortOrder, url } =
      req.body;
    console.log(id, title, description, pageType, active, sortOrder, url);

    const updateStaticPage = await staticPages.findOneAndUpdate(
      { id: id },
      {
        $set: {
          title,
          description,
          pageType,
          active,
          sortOrder,
          url,
        },
      },
      { new: true }
    );

    if (!updateStaticPage) {
      return res.status(409).json({ success: true, message: "Unsuccessfull" });
    }
    res
      .status(200)
      .json({ success: true, message: "Static Page updated Successfully" });
  } catch (err) {
    console.log(err);
  }
};

const getStaticPageData = async (req, res) => {
  try {
    const staticPageId = req.query.staticPageId;
    console.log(staticPageId);
    if (!staticPageId) {
      return res
        .status(404)
        .json({ success: false, message: "Static page Id Not Defined" });
    }
    const findStaticPage = await staticPages.findOne({ id: staticPageId });

    if (!findStaticPage) {
      return res
        .status(404)
        .json({ success: false, message: "Static page Id Not Defined" });
    }

    res
      .status(200)
      .json({ success: true, message: "Static page Found", findStaticPage });
  } catch (err) {
    console.log(err);
  }
};

const searchActiveStaticPages = async (req, res) => {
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
    const getData = await staticPages.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
const searchRestoreStaticPages = async (req, res) => {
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
    const getData = await staticPages.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export {
  getActiveStaticPages,
  getRestoreStaticPages,
  createNewStaticPage,
  deleteStaticPage,
  updateStaticPage,
  getStaticPageData,
  searchActiveStaticPages,
  searchRestoreStaticPages,
};

import discountApplyBy from "../modules/discountApplyBy.js";
import Discount from "../modules/discount.js";
import CategoriesSchema from "../modules/categories.js";
import Counter from "../modules/counter.js";
import BrandSchema from "../modules/brand.js";
import Products from "../modules/products.js";

const getDiscountApplyBy = async (req, res) => {
  try {
    const getAll = await discountApplyBy.find();
    if (!getAll) {
      return res
        .status(404)
        .json({ success: false, message: "Data Not Found" });
    }
    res.status(200).json(getAll);
  } catch (err) {
    console.log(err);
  }
};

const getDiscountApplicableOn = async (req, res) => {
  try {
    const selected = req.query.selected;
    console.log(selected);
    let getAll = [];
    if (!selected) {
      return res
        .status(404)
        .json({ succes: false, message: "Selected Value was Not Defined" });
    }
    if (selected === "ALL" || selected === "All") {
      return res.status(200).json({
        success: true,
        message: "Discount Apply On All Products",
        getAll,
      });
    }
    if (
      selected === "Category" ||
      selected === "category" ||
      selected === "CATEGORY"
    ) {
      const getAll = await CategoriesSchema.find({ active: "1" });
      if (!getAll) {
        return res
          .status(404)
          .json({ success: false, message: "Categories Not Found" });
      }
      return res.status(200).json({
        success: true,
        message: "categories Data Found",
        getAll,
      });
    }
    if (selected === "Brands" || selected === "BRANDS") {
      const getAll = await BrandSchema.find({ active: "1" });
      if (!getAll) {
        return res
          .status(404)
          .json({ success: false, message: "Brands Data Not Found" });
      }
      return res.status(200).json({
        success: true,
        message: "Brands Data Founds",
        getAll,
      });
    }

    if (
      selected === "Product" ||
      selected === "PRODUCT" ||
      selected === "product"
    ) {
      const getAll = await Products.find({
        active: "1",
        verified: 1,
        rejected: 0,
      });
      if (!getAll) {
        return res
          .status(404)
          .json({ success: false, message: "Product Data Not Found" });
      }
      return res.status(200).json({
        success: true,
        message: "Product Data Founds",
        getAll,
      });
    }
    res.status(200).json(getAll);
  } catch (err) {
    console.log(err);
  }
};

const createDiscount = async (req, res) => {
  try {
    const {
      discountTitle,
      discountCode,
      discountType,
      applicableFrom,
      applicableTo,
      discountApplyBy,
      discountApplicableOn,
      discountValue,
      description,
      applicableLimit,
      applicableUpto,
      firstVisit,
    } = req.body;

    // GET next id
    const counter = await Counter.findOneAndUpdate(
      { name: "discount_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );

    const newDiscount = new Discount({
      id: counter.seq,
      discountTitle,
      discountCode,
      discountType,
      applicableFrom,
      applicableTo,
      discountApplyBy,
      discountApplicableOn,
      discountValue,
      description,
      applicableLimit,
      applicableUpto,
      firstVisit,
    });

    await newDiscount.save();

    res
      .status(200)
      .json({ success: true, message: "Discount Created Successsfully" });
  } catch (err) {
    console.log(err);
  }
};

const getActiveDiscount = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await Discount.countDocuments({ active: "1" });

    const allDiscount = await Discount.find({ active: "1" })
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
      data: allDiscount,
    });
  } catch (err) {
    console.log(err);
  }
};

const getRestoreDiscount = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await Discount.countDocuments({ active: "0" });

    const allDiscount = await Discount.find({ active: "0" })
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
      data: allDiscount,
    });
  } catch (err) {
    console.log(err);
  }
};

const getAllDiscountReport = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await Discount.countDocuments();

    const allDiscount = await Discount.find().skip(skip).limit(limit).exec();

    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit);
    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: allDiscount,
    });
  } catch (err) {
    console.log(err);
  }
};

const getDiscountDetails = async (req, res) => {
  try {
    const discountId = req.query.discountId;
    console.log(discountId);
    const findDiscountDetails = await Discount.findOne({ id: discountId });
    if (!findDiscountDetails) {
      return res
        .status(404)
        .json({ success: false, message: "Discount Details Not Found" });
    }
    res.status(200).json({
      success: true,
      message: "fetch Data Successfully",
      findDiscountDetails,
    });
  } catch (err) {
    console.log(err);
  }
};

const updateDiscountData = async (req, res) => {
  try {
    const id = req.query.id;
    const {
      discountTitle,
      discountCode,
      discountType,
      applicableFrom,
      applicableTo,
      discountApplyBy,
      discountApplicableOn,
      discountValue,
      description,
      applicableLimit,
      applicableUpto,
      firstVisit,
    } = req.body;

    const findAndUpdate = await Discount.findOneAndUpdate(
      { id },
      {
        $set: {
          discountTitle,
          discountCode,
          discountType,
          applicableFrom,
          applicableTo,
          discountApplyBy,
          discountApplicableOn,
          discountValue,
          description,
          applicableLimit,
          applicableUpto,
          firstVisit,
        },
      },
      {
        new: true,
      },
    );

    res.status(200).json({
      success: true,
      message: "Discount Updated Successsfully",
      findAndUpdate,
    });
  } catch (err) {
    console.log(err);
  }
};

const deleteDiscount = async (req, res) => {
  try {
    const discountId = req.query.discountId;
    if (!discountId) {
      return res
        .status(404)
        .json({ success: false, message: "Discount id was Not Defined" });
    }
    const findDiscount = await Discount.findOneAndUpdate(
      { id: discountId },
      { $set: { active: "0" } },
      { new: true },
    );

    if (!findDiscount) {
      return res
        .status(404)
        .json({ success: false, message: "Discount Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Discount Deleted Successsfully" });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err });
  }
};

const restoreDiscount = async (req, res) => {
  try {
    const discountId = req.query.discountId;
    if (!discountId) {
      return res
        .status(404)
        .json({ success: false, message: "Discount id was Not Defined" });
    }
    const findDiscount = await Discount.findOneAndUpdate(
      { id: discountId },
      { $set: { active: "1" } },
      { new: true },
    );

    if (!findDiscount) {
      return res
        .status(404)
        .json({ success: false, message: "Discount Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Discount Restore Successsfully" });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err });
  }
};

export {
  getDiscountApplyBy,
  getDiscountApplicableOn,
  createDiscount,
  getActiveDiscount,
  getDiscountDetails,
  updateDiscountData,
  deleteDiscount,
  getRestoreDiscount,
  restoreDiscount,
  getAllDiscountReport,
};

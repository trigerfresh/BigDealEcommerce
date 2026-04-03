// controllers/vendorController.js
import VendorSchema from "../modules/vendor.js";
import bcrypt from "bcrypt";
import Counter from "../modules/counter.js";

const createNewVendor = async (req, res) => {
  try {
    const {
      vendor_name,
      phone,
      email,
      company_name,
      username,
      password,
      gst_no,
      brand_names,
      pickup_address,
      bank_details,
    } = req.body;

    // Check existing username
    const existing = await VendorSchema.findOne({ username });
    if (existing) {
      return res
        .status(400)
        .json({ success: false, message: "Username already exists" });
    }

    const counter = await Counter.findOneAndUpdate(
      { name: "vendor_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const vendor = new VendorSchema({
      id: counter.seq,
      vendor_name,
      phone,
      email,
      company_name,
      username,
      password: hashedPassword,
      gst_no,
      brand_names,
      pickup_address,
      bank_details,
    });

    await vendor.save();

    res.status(201).json({
      success: true,
      message: "Vendor created successfully",
      data: vendor,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const updateVendorData = async (req, res) => {
  try {
    const {
      vendorId,
      vendor_name,
      phone,
      email,
      company_name,
      username,
      gst_no,
      brand_names,
      pickup_address,
      bank_details,
    } = req.body;

    console.log(vendorId);

    // // Hash password
    // const hashedPassword = await bcrypt.hash(password, 10);

    const updateVendor = await VendorSchema.findOneAndUpdate(
      { id: vendorId },
      {
        vendor_name,
        phone,
        email,
        company_name,
        username,
        gst_no,
        brand_names,
        pickup_address,
        bank_details,
      },
    );

    res.status(201).json({
      success: true,
      message: "Vendor updated successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getPenddingSellerData = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await VendorSchema.countDocuments({
      active: "1",
      verified: 0,
      rejected: 0,
    });

    const allVendor = await VendorSchema.find({
      active: "1",
      verified: 0,
      rejected: 0,
    })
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
      data: allVendor,
    });
  } catch (err) {
    console.log(err);
  }
};

const getApprovedSellerData = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await VendorSchema.countDocuments({
      active: "1",
      verified: 1,
    });

    const allVendor = await VendorSchema.find({ active: "1", verified: 1 })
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
      data: allVendor,
    });
  } catch (err) {
    console.log(err);
  }
};

const getRestoreSellerData = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await VendorSchema.countDocuments({ active: "0" });

    const allVendor = await VendorSchema.find({ active: "0" })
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
      data: allVendor,
    });
  } catch (err) {
    console.log(err);
  }
};

const deleteVendor = async (req, res) => {
  try {
    const vendorId = req.query.vendorId;
    console.log(vendorId);
    if (!vendorId) {
      return res
        .status(404)
        .json({ success: false, message: "vendor id was Not Defined" });
    }
    const findVendor = await VendorSchema.findOneAndUpdate(
      { id: vendorId },
      { $set: { active: "0" } },
      { new: true },
    );

    if (!findVendor) {
      return res
        .status(404)
        .json({ success: false, message: "vendor Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "vendor Deleted Successsfully" });
  } catch (err) {
    console.log(err);
  }
};

const getVendorDetails = async (req, res) => {
  try {
    const vendorId = req.query.vendorId;
    console.log(vendorId);
    if (!vendorId) {
      return res.status(404).json({ success: false, message: "Id Not Found" });
    }
    const findVendor = await VendorSchema.findOne({ id: vendorId });
    if (!findVendor) {
      return res
        .status(404)
        .json({ success: false, message: "Vendor Not Found" });
    }
    res.status(200).json({ success: true, message: "Data Found", findVendor });
  } catch (err) {
    console.log(err);
  }
};

const approvedSeller = async (req, res) => {
  try {
    const sellerId = req.query.sellerId;
    if (!sellerId) {
      return res
        .status(404)
        .json({ success: false, message: "Seller Id is Not Valied" });
    }
    const approovesSeller = await VendorSchema.findOneAndUpdate(
      { id: sellerId },
      {
        $set: {
          verified: 1,
          rejected: 0,
        },
      },
    );
    if (!approovesSeller) {
      return res
        .status(404)
        .json({ success: false, message: "Seller Not Found" });
    }
    res.status(201).json({ success: true, message: "Seller Approved" });
  } catch (err) {
    console.log(err);
  }
};

export {
  createNewVendor,
  getRestoreSellerData,
  getApprovedSellerData,
  getPenddingSellerData,
  getVendorDetails,
  deleteVendor,
  approvedSeller,
  updateVendorData,
};

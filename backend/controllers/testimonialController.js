import Testimonial from "../modules/testimonial.js";
import Counter from "../modules/counter.js";
import { basePath } from "../utils/basePath.js";

const getActiveTestimonial = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await Testimonial.countDocuments({ active: "1" });

    const allTestimonial = await Testimonial.find({ active: "1" })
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
      data: allTestimonial,
    });
  } catch (err) {
    console.log(err);
  }
};

const getRestoreTestimonial = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await Testimonial.countDocuments({ active: "0" });

    const allTestimonial = await Testimonial.find({ active: "0" })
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
      data: allTestimonial,
    });
  } catch (err) {
    console.log(err);
  }
};

const createTestimonial = async (req, res) => {
  try {
    const { clientName, designation, location, comments, imagefile } = req.body;

    if (!clientName || !designation || !location || !comments || !req.file) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }
    let cleanPath;
    if (req.file) {
      const imageFilePath = req.file ? req.file.path : null;
      cleanPath = imageFilePath?.replace(basePath, "") || null;
    }
    const counter = await Counter.findOneAndUpdate(
      { name: "testimonial_id" },
      { $inc: { seq: 20 } },
      { new: true, upsert: true },
    );

    const testimonial = await Testimonial.create({
      id: counter.seq,
      clientName,
      designation,
      location,
      comments,
      image: cleanPath,
    });

    res.status(201).json({
      success: true,
      message: "Testimonial created successfully",
      data: testimonial,
    });
  } catch (err) {
    console.error("Create Testimonial Error:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

const updateTestimonial = async (req, res) => {
  try {
    const {
      clientName,
      designation,
      location,
      comments,
      imagefile,
      testimonialId,
    } = req.body;

    if (!clientName || !designation || !location || !comments) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }
    let cleanPath;
    if (req.file) {
      const imageFilePath = req.file ? req.file.path : null;
      cleanPath = imageFilePath?.replace(basePath, "") || null;
    }

    await Testimonial.findOneAndUpdate(
      { id: testimonialId },
      {
        clientName,
        designation,
        location,
        comments,
        image: cleanPath,
      },
    );

    res.status(201).json({
      success: true,
      message: "Testimonial updated successfully",
    });
  } catch (err) {
    console.error("Create Testimonial Error:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

const deleteTestimonial = async (req, res) => {
  try {
    const testimonialId = req.query.testimonialId;
    console.log(testimonialId);
    if (!testimonialId) {
      return res
        .status(404)
        .json({ success: false, message: "Testimonial id was Not Defined" });
    }
    const findTestimonial = await Testimonial.findOneAndUpdate(
      { id: testimonialId },
      { $set: { active: "0" } },
      { new: true },
    );

    if (!findTestimonial) {
      return res
        .status(404)
        .json({ success: false, message: "Testimonial Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Testimonial Deleted Successsfully" });
  } catch (err) {
    console.log(err);
  }
};

const getTestimonialDetails = async (req, res) => {
  try {
    const testimonialId = req.query.testimonialId;
    console.log(testimonialId);
    if (!testimonialId) {
      return res
        .status(404)
        .json({ success: false, message: "Testimonial Id Not Defined" });
    }
    const findTestimonial = await Testimonial.findOne({ id: testimonialId });

    if (!findTestimonial) {
      return res
        .status(404)
        .json({ success: false, message: "Testimonial Id Not Defined" });
    }

    res
      .status(200)
      .json({ success: true, message: "Testimonial Found", findTestimonial });
  } catch (err) {
    console.log(err);
  }
};

export {
  getRestoreTestimonial,
  getActiveTestimonial,
  createTestimonial,
  deleteTestimonial,
  getTestimonialDetails,
  updateTestimonial,
};

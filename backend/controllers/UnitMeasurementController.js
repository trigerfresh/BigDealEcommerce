import unitMeasurementSchema from "../modules/unitOfMeasurements.js";
import Counter from "../modules/counter.js";

const getActiveUnitMeasurement = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await unitMeasurementSchema.countDocuments({ active: "1" });

    const allUnitMeasurement = await unitMeasurementSchema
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
      data: allUnitMeasurement,
    });
  } catch (err) {
    console.log(err);
  }
};

const getRestoreUnitMeasurement = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await unitMeasurementSchema.countDocuments({ active: "0" });

    const allUnitMeasurement = await unitMeasurementSchema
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
      data: allUnitMeasurement,
    });
  } catch (err) {
    console.log(err);
  }
};

const createNewUnitMeasurement = async (req, res) => {
  try {
    const { name, symbol, active, sortOrder } = req.body;
    console.log(name, symbol, active, sortOrder);

    const counter = await Counter.findOneAndUpdate(
      { name: "unit-of-measurements_id" },
      { $inc: { seq: 12 } },
      { new: true, upsert: true }
    );

    const newUnitMeasurement = new unitMeasurementSchema({
      id: counter.seq,
      name,
      symbol,
      active,
      sortOrder,
    });

    await newUnitMeasurement.save();

    if (!newUnitMeasurement) {
      return res.status(409).json({ success: true, message: "Unsuccessfull" });
    }
    res.status(200).json({
      success: true,
      message: "UnitMeasurement Created Successfully",
    });
  } catch (err) {
    console.log(err);
  }
};

const deleteUnitMeasurement = async (req, res) => {
  try {
    const unitOfMeasurementId = req.query.unitOfMeasurementId;
    console.log(unitOfMeasurementId);
    if (!unitOfMeasurementId) {
      return res
        .status(404)
        .json({ success: false, message: "StaticPage id was Not Defined" });
    }
    const findUnitOfMeasurement = await unitMeasurementSchema.findOneAndUpdate(
      { id: unitOfMeasurementId },
      { $set: { active: "0" } },
      { new: true }
    );

    if (!findUnitOfMeasurement) {
      return res
        .status(404)
        .json({ success: false, message: "Unit Measurement Not Found" });
    }
    res.status(200).json({
      success: true,
      message: "Unit Measurement Deleted Successsfully",
    });
  } catch (err) {
    console.log(err);
  }
};

const getUnitOfMeasurementData = async (req, res) => {
  try {
    const unitOfMeasurementId = req.query.unitOfMeasurementId;
    console.log(unitOfMeasurementId);
    if (!unitOfMeasurementId) {
      return res
        .status(404)
        .json({ success: false, message: "UnitOfMeasurementId Not Defined" });
    }
    const findUnitOfMeasurement = await unitMeasurementSchema.findOne({
      id: unitOfMeasurementId,
    });

    if (!findUnitOfMeasurement) {
      return res
        .status(404)
        .json({ success: false, message: "UnitOfMeasurement Id Not Defined" });
    }

    res.status(200).json({
      success: true,
      message: "Static page Found",
      findUnitOfMeasurement,
    });
  } catch (err) {
    console.log(err);
  }
};

const updateUnitMeasurement = async (req, res) => {
  try {
    const { id, name, symbols, active, sortOrder } = req.body;
    console.log(id, name, symbols, active, sortOrder);

    const updateUnitMeasurement = await unitMeasurementSchema.findOneAndUpdate(
      { id: id },
      {
        $set: {
          name,
          symbols,
          active,
          sortOrder,
        },
      },
      { new: true }
    );

    if (!updateUnitMeasurement) {
      return res.status(409).json({ success: true, message: "Unsuccessfull" });
    }
    res
      .status(200)
      .json({ success: true, message: "Static Page updated Successfully" });
  } catch (err) {
    console.log(err);
  }
};

const searchActiveUnitMeasurement = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          name: { $regex: query, $options: "i" },
          active: "1",
        },
      ];
    }
    const getData = await unitMeasurementSchema.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
const searchRestoreUnitMeasurement = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query;
    let filter = {};
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          name: { $regex: query, $options: "i" },
          active: "0",
        },
      ];
    }
    const getData = await unitMeasurementSchema.find(filter).limit(50);
    res.json(getData);
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export {
  getRestoreUnitMeasurement,
  getActiveUnitMeasurement,
  createNewUnitMeasurement,
  deleteUnitMeasurement,
  getUnitOfMeasurementData,
  updateUnitMeasurement,
  searchRestoreUnitMeasurement,
  searchActiveUnitMeasurement,
};

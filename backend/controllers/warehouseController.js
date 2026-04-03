import Warehouse from "../modules/warehouse.js";
import Counter from "../modules/counter.js";

const addNewWareHouse = async (req, res) => {
  try {
    const {
      warehouse_name,
      contact_name,
      phone,
      address,
      city,
      state,
      pincode,
      gst_no,
      support_email,
      support_phone,
    } = req.body;

    // Basic validation
    if (
      !warehouse_name ||
      !contact_name ||
      !phone ||
      !address ||
      !city ||
      !state ||
      !pincode
    ) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }
    const counter = await Counter.findOneAndUpdate(
      { name: "warehouse_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );
    const warehouse = new Warehouse({
      id: counter.seq,
      warehouse_name,
      contact_name,
      phone,
      address,
      city,
      state,
      pincode,
      gst_no,
      support_email,
      support_phone,
    });

    await warehouse.save();

    res.status(201).json({
      success: true,
      message: "Warehouse created successfully",
      data: warehouse,
    });
  } catch (err) {
    console.error(err);

    if (err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Warehouse already exists",
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getNewWareHouseData = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const total = await Warehouse.countDocuments({ active: "1" });

    const allWarehouse = await Warehouse.find({ active: "1" })
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 })
      .exec();

    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit);
    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: allWarehouse,
    });
  } catch (err) {
    console.log(err);
  }
};

const deleteWarehouse = async (req, res) => {
  try {
    const warehouseId = req.query.warehouseId;
    if (!warehouseId) {
      return res.status(200).json({ success: false, message: "Id Not Found" });
    }
    const findWarehouse = await Warehouse.findOneAndUpdate(
      { id: warehouseId },
      {
        $set: {
          active: "0",
        },
      },
    );
    if (!findWarehouse) {
      return res
        .status(201)
        .json({ success: false, message: "Warehouse Not Found" });
    }
    res.status(200).json({ success: true, message: "Deleted Successfully" });
  } catch (err) {
    console.log(err);
  }
};

export { addNewWareHouse, getNewWareHouseData, deleteWarehouse };

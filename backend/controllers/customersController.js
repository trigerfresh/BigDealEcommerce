import Customers from "../modules/customers.js";
import Counter from "../modules/counter.js";

const getActiveCustomers = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await Customers.countDocuments({ active: "1" });

    const allCustomers = await Customers.find({ active: "1" })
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
      data: allCustomers,
    });
  } catch (err) {
    console.log(err);
  }
};

const getRestoreCustomers = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;

    const total = await Customers.countDocuments({ active: "0" });

    const allCustomers = await Customers.find({ active: "0" })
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
      data: allCustomers,
    });
  } catch (err) {
    console.log(err);
  }
};

const submitCustomerData = async (req, res) => {
  try {
    const {
      address,
      billing_whatsappno,
      city,
      country,
      email,
      firstname,
      gst_no,
      lastname,
      middlename,
      phone,
      state,
    } = req.body;

    const counter = await Counter.findOneAndUpdate(
      { name: "customer_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );

    const newCustomers = new Customers({
      id: counter.seq,
      firstName: firstname,
      middleName: middlename,
      lastName: lastname,
      email: email,
      contactNo: phone,
      city: city,
      state: state,
      country: country,
      registerDate: Date.now(),
    });

    await newCustomers.save();

    if (!newCustomers) {
      return res.status(409).json({ success: true, message: "Unsuccessfull" });
    }
    res
      .status(200)
      .json({ success: true, message: "Static Page Created Successfully" });
  } catch (err) {
    console.log(err);
  }
};

const getCustomerData = async (req, res) => {
  try {
    const customerId = req.query.customerId;
    const findCustomer = await Customers.findOne({ id: customerId });
    if (!findCustomer) {
      return res
        .status(404)
        .json({ success: false, message: "Customer Data Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Data Found", findCustomer });
  } catch (err) {
    console.log(err);
  }
};

const deleteCustomer = async (req, res) => {
  try {
    const customerId = req.query.customerId;
    console.log(customerId);
    if (!customerId) {
      return res
        .status(404)
        .json({ success: false, message: "StaticPage id was Not Defined" });
    }
    const findCustomer = await Customers.findOneAndUpdate(
      { id: customerId },
      { $set: { active: "0" } },
      { new: true },
    );

    if (!findCustomer) {
      return res
        .status(404)
        .json({ success: false, message: "Customers Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Customers Deleted Successsfully" });
  } catch (err) {
    console.log(err);
  }
};

export {
  getRestoreCustomers,
  getActiveCustomers,
  submitCustomerData,
  getCustomerData,
  deleteCustomer,
};

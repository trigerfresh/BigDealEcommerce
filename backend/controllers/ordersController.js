import BillDetails from "../modules/billDetails.js";
import ecommerceOrders from "../modules/ecommerceOrders.js";
import ExcelJS from "exceljs";

const getAllOrders = async (req, res) => {
  try {
    const { fromDate, toDate, status, orderId } = req.query;

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Build dynamic filter object
    const filter = {};

    // ✅ Date filter using createdOn
    if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);

      // Include full end day till 23:59:59
      end.setHours(23, 59, 59, 999);

      filter.createdOn = {
        $gte: start,
        $lte: end,
      };
    }

    // Status filter
    if (status && status !== "All") {
      filter.status = status;
    }

    // Order ID filter
    if (orderId) {
      filter.invoiceNo = orderId;
    }

    // console.log("Applied Filter:", filter);

    const total = await BillDetails.countDocuments(filter);

    const getAllBillDetails = await BillDetails.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 }) // optional
      .exec();

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: getAllBillDetails,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

const getChangeOrders = async (req, res) => {
  try {
    res.status(200).json({ success: true, message: "Data Found" });
  } catch (err) {
    console.log(err);
  }
};

const getAllInvoiceDetails = async (req, res) => {
  try {
    const invoiceId = req.query.invoiceId;
    if (!invoiceId) {
      return res
        .status(404)
        .json({ success: false, message: "Invoice Id Not Defined" });
    }
    const findInvoiceOrderId = await BillDetails.findOne({
      id: invoiceId,
    });

    if (!findInvoiceOrderId) {
      return res
        .status(404)
        .json({ success: false, message: "Order details Not Found" });
    }
    const orderId = findInvoiceOrderId.invoiceNo;
    const Orders = await ecommerceOrders.find({ orderId });

    if (!Orders) {
      return res
        .status(404)
        .json({ success: false, message: "Orders not Found" });
    }

    res.status(200).json({ success: true, Orders, findInvoiceOrderId });
  } catch (err) {
    console.log(err);
  }
};

const getAllFailedOrder = async (req, res) => {
  try {
    const { fromDate, toDate, orderId } = req.query;

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Build dynamic filter object
    const filter = {};

    // ✅ Date filter using createdOn
    if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);

      // Include full end day till 23:59:59
      end.setHours(23, 59, 59, 999);

      filter.createdOn = {
        $gte: start,
        $lte: end,
      };
    }

    // Order ID filter
    if (orderId) {
      filter.invoiceNo = orderId;
    }

    filter.status = "Failed";

    console.log("Failed Filter:", filter);

    const total = await BillDetails.countDocuments(filter);

    const getAllBillDetails = await BillDetails.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 }) // optional
      .exec();

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: getAllBillDetails,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

const getShowDetails = async (req, res) => {
  try {
    const invoiceId = req.query.invoiceId;
    if (!invoiceId) {
      return res
        .status(404)
        .json({ success: false, message: "Invoice Id is Invalied" });
    }
    const getDetails = await BillDetails.findOne({ id: invoiceId });
    if (!getDetails) {
      return res
        .status(404)
        .json({ success: false, message: "Invoice Details Not Found" });
    }

    const orderId = getDetails.invoiceNo;
    const Orders = await ecommerceOrders.find({ orderId });

    res.status(200).json({
      success: true,
      message: "Fetch Data Successfully",
      getDetails,
      Orders,
    });
  } catch (err) {
    console.log(err);
  }
};

const getPaymentsData = async (req, res) => {
  try {
    const { fromDate, toDate, orderId } = req.query;

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Build dynamic filter object
    const filter = {};

    // ✅ Date filter using createdOn
    if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);

      // Include full end day till 23:59:59
      end.setHours(23, 59, 59, 999);

      filter.createdOn = {
        $gte: start,
        $lte: end,
      };
    }

    // Order ID filter
    if (orderId) {
      filter.invoiceNo = orderId;
    }

    filter.status = "Order Received";

    const total = await BillDetails.countDocuments(filter);

    const getAllOrdersPayments = await BillDetails.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ sortOrder: 1 }) // optional
      .exec();

    const totalPages = Math.ceil(total / limit);

    // 🔹 Sum of totalAmount
    const sumResult = await BillDetails.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          totalAmountSum: { $sum: { $toDouble: "$totalAmount" } }, // convert if stored as string
          totalGSTSum: { $sum: { $toDouble: "$totalgst" } }, // convert if stored as string
        },
      },
    ]);

    const totalAmount = sumResult[0]?.totalAmountSum || 0;
    const totalGSTAmount = sumResult[0]?.totalGSTtSum || 0;

    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      totalAmount,
      totalGSTAmount,
      data: getAllOrdersPayments,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

const downloadPayments = async (req, res) => {
  try {
    // A. Fetch data from MongoDB
    const invoiceDeatils = await BillDetails.find({}).lean();

    // B. Create a new Workbook and Worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Primary Categories Data");

    // C. Define Headers and Keys
    worksheet.columns = [
      { header: "ID", key: "id", width: 25 },
      {
        header: "Invoice No",
        key: "invoiceNo",
        width: 35,
      },
      {
        header: "Invoice Date",
        key: "createdOn",
        width: 20,
        style: { numFmt: "yyyy-mm-dd" },
      },
      { header: "Customer Name", key: "customerName", width: 15 },
      { header: "Address", key: "customerAddress", width: 40 },
    ];

    // D. Add the fetched data rows
    invoiceDeatils.forEach((invoice) => {
      worksheet.addRow(invoice);
    });

    // E. Set Response Headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="primary_categories_export_${Date.now()}.xlsx"`
    );

    // F. Stream the Workbook to the Response
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error generating XLSX:", error);
    res.status(500).send("Error downloading file: " + error.message);
  }
};

export {
  getAllOrders,
  getChangeOrders,
  getAllFailedOrder,
  getAllInvoiceDetails,
  getShowDetails,
  getPaymentsData,
  downloadPayments,
};

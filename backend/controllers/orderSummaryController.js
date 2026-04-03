import BillDetails from "../modules/billDetails.js";
import ecommerceOrders from "../modules/ecommerceOrders.js";
import ExcelJS from "exceljs";

const getAllOrdersSummary = async (req, res) => {
  try {
    const { fromDate, toDate, status, orderId } = req.query;

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // 1. Build the filter object (Match Stage)
    const matchFilter = {};

    if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);
      end.setHours(23, 59, 59, 999);
      matchFilter.createdOn = { $gte: start, $lte: end };
    }

    if (status && status !== "All") {
      matchFilter.status = status;
    }

    if (orderId) {
      matchFilter.orderId = orderId;
    }

    // 2. Use Aggregation to Join Collections
    const ordersWithDetails = await ecommerceOrders.aggregate([
      { $match: matchFilter }, // Filter first (efficient)
      {
        $lookup: {
          from: "billDetails", // The name of the collection to join
          localField: "orderId", // Field in ecommerceOrders
          foreignField: "invoiceNo", // Field in billdetails that matches
          as: "billingStatus", // The name of the new array field
        },
      },
      // Optional: If billingInfo is a single object, not an array
      { $unwind: { path: "$billingStatus", preserveNullAndEmptyArrays: true } },
      { $sort: { createdOn: -1 } },
      { $skip: skip },
      { $limit: limit },
    ]);

    // 3. Get total count for pagination
    const total = await ecommerceOrders.countDocuments(matchFilter);
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: ordersWithDetails,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

const downloadOrdersSummary = async (req, res) => {
  try {
    // A. Fetch data from MongoDB
    const ecommerceOrdersDetails = await ecommerceOrders.find({}).lean();

    // B. Create a new Workbook and Worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("ecommerceOrders Details Data");

    // C. Define Headers and Keys
    worksheet.columns = [
      { header: "ID", key: "id", width: 25 },
      {
        header: "orderId",
        key: "orderId",
        width: 35,
      },
      {
        header: "suborderId",
        key: "suborderId",
        width: 35,
      },
      {
        header: "productName",
        key: "productName",
        width: 55,
      },
      {
        header: "Order Date",
        key: "createdOn",
        width: 20,
        style: { numFmt: "yyyy-mm-dd" },
      },
      { header: "Customer Name", key: "customerName", width: 15 },
      { header: "Address", key: "customerAddress", width: 40 },
    ];

    // D. Add the fetched data rows
    ecommerceOrdersDetails.forEach((invoice) => {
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

export { getAllOrdersSummary, downloadOrdersSummary };

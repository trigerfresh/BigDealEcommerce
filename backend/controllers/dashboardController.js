import BillDetails from "../modules/billDetails.js";
import ecommerceOrders from "../modules/ecommerceOrders.js";
import Products from "../modules/products.js";
import VendorSchema from "../modules/vendor.js";
import productStock from "../modules/productStock.js";

const getDateMatch = (from, to) => {
  if (!from || !to) return {};

  return {
    createdOn: {
      $gte: new Date(from),
      $lte: new Date(to + "T23:59:59.999Z"),
    },
  };
};

const getDashboardData = async (req, res) => {
  try {
    const { from, to } = req.query;
    const dateMatch = getDateMatch(from, to);

    const totalBills = await BillDetails.countDocuments(dateMatch);
    const totalOrders = await ecommerceOrders.countDocuments(dateMatch);

    const lowStock = await productStock.aggregate([
      { $match: { ...dateMatch } },
      {
        $addFields: {
          stockCountNumeric: {
            $convert: {
              input: "$stockCount",
              to: "int",
              onError: 999,
              onNull: 0,
            },
          },
        },
      },
      {
        $match: {
          stockCountNumeric: { $lt: 5 },
        },
      },
    ]);
    const totalStock = await productStock.countDocuments(dateMatch);
    const totalOutOfStock = await productStock.countDocuments(dateMatch, {
      stockCount: "Consumable",
    });
    const totalApprovedStock = await productStock.countDocuments(dateMatch, {
      active: "1",
    });

    const inventory = {
      totalStock,
      totalOutOfStock,
      totalApprovedStock,
      lowStock: lowStock.length,
    };

    const totalRejectedProduct = await Products.countDocuments(dateMatch, {
      rejected: 0,
    });
    const totalApprovedProduct = await Products.countDocuments(dateMatch, {
      verified: 1,
      active: "1",
    });
    const totalDisableProduct = await Products.countDocuments(dateMatch, {
      active: "0",
    });
    const totalPendingProduct = await Products.countDocuments(dateMatch, {
      verified: 0,
      rejected: 0,
    });

    const totalSeller = await VendorSchema.countDocuments(dateMatch);
    const totalRejectedSeller = await VendorSchema.countDocuments(dateMatch, {
      verified: 0,
      rejected: 1,
    });
    const totalApprovedSeller = await VendorSchema.countDocuments(dateMatch, {
      verified: 1,
      rejected: 0,
    });
    const totalPendingSeller = await VendorSchema.countDocuments(dateMatch, {
      verified: 0,
      rejected: 0,
    });

    const findOrderStatus = await BillDetails.aggregate([
      { $match: { ...dateMatch } },
      {
        $match: {
          status: { $in: ["Failed", "Delivered", "Pending"] },
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    // Convert into readable object
    const orderStatus = {
      Failed: 0,
      Delivered: 0,
      Pending: 0,
    };

    findOrderStatus.forEach((item) => {
      orderStatus[item._id] = item.count;
    });

    const seller = {
      totalSeller,
      totalRejectedSeller,
      totalApprovedSeller,
      totalPendingSeller,
    };

    const product = {
      totalRejectedProduct,
      totalApprovedProduct,
      totalDisableProduct,
      totalPendingProduct,
    };

    const ordersYearOnYear = await BillDetails.aggregate([
      {
        $match: {
          createdOn: { $ne: null },
        },
      },
      { $match: { ...dateMatch } },
      {
        $group: {
          _id: { $year: "$createdOn" },
          sales: { $sum: "$totalAmount" },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    const chartData = [
      ["Year", "Sales"],
      ...ordersYearOnYear.map((item) => [item._id.toString(), item.count]),
    ];

    const result = await BillDetails.aggregate([
      { $match: { ...dateMatch } },
      {
        $group: {
          _id: null,
          totalAmountSum: { $sum: "$totalAmount" },
        },
      },
    ]);

    const totalAmount = result[0]?.totalAmountSum || 0;

    const data = await BillDetails.aggregate([
      { $match: { ...dateMatch } },
      {
        $group: { _id: "$customerId" },
      },
      {
        $count: "totalCustomers",
      },
    ]);

    const totalCustomers = data[0]?.totalCustomers || 0;

    // if (!totalBills || !totalOrders || !totalAmount || !totalCustomers) {
    //   return res
    //     .status(500)
    //     .json({ success: false, message: "Data Not Found" });
    // }
    const allData = {
      totalBills,
      totalOrders,
      totalAmount,
      totalCustomers,
    };

    const productOfMonth = await getProductOfMonth(dateMatch);

    res.status(200).json({
      success: true,
      message: "Data Found Successfully",
      allData,
      product,
      seller,
      inventory,
      chartData,
      orderStatus,
      productOfMonth,
    });
  } catch (err) {
    console.log(err);
  }
};

export { getDashboardData, getProductSalesData };

const getProductSalesData = async (req, res) => {
  try {
    const { type, from, to } = req.query;
    const dateMatch = getDateMatch(from, to);

    let data = [];

    if (type === "day") {
      data = await getDayWiseSales(dateMatch);
    } else if (type === "week") {
      data = await getWeekWiseSales(dateMatch);
    } else if (type === "month") {
      data = await getMonthWiseSales(dateMatch);
    } else {
      return res.status(400).json({ message: "Invalid type" });
    }

    const chart = [
      ["Date", "Sales", "Quantity"],
      ...data.map((d) => [
        type === "month"
          ? `${d._id.month}-${d._id.year}`
          : type === "week"
            ? `W${d._id.week}-${d._id.year}`
            : d._id,
        d.totalSales,
        d.totalQty,
      ]),
    ];

    res.json(chart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const getDayWiseSales = async (dateMatch) => {
  return await ecommerceOrders.aggregate([
    { $match: { ...dateMatch } },
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: "$createdOn" },
        },
        totalSales: { $sum: "$salePrice" },
        totalQty: { $sum: "$qty" },
      },
    },
    { $sort: { _id: 1 } },
  ]);
};

const getWeekWiseSales = async (dateMatch) => {
  return await ecommerceOrders.aggregate([
    { $match: { ...dateMatch } },
    {
      $group: {
        _id: {
          year: { $isoWeekYear: "$createdOn" },
          week: { $isoWeek: "$createdOn" },
        },
        totalSales: { $sum: "$salePrice" },
        totalQty: { $sum: "$qty" },
      },
    },
    { $sort: { "_id.year": 1, "_id.week": 1 } },
  ]);
};

const getMonthWiseSales = async (dateMatch) => {
  return await ecommerceOrders.aggregate([
    { $match: { ...dateMatch } },
    {
      $group: {
        _id: {
          year: { $year: "$createdOn" },
          month: { $month: "$createdOn" },
        },
        totalSales: { $sum: "$salePrice" },
        totalQty: { $sum: "$qty" },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);
};

// const getProductSalesData = async (req, res) => {
//   const { type } = req.query; // day | week | month
//   let data;

//   if (type === "day") data = await getDayWiseSales();
//   if (type === "week") data = await getWeekWiseSales();
//   if (type === "month") data = await getMonthWiseSales();

//   const chart = [
//     ["Date", "Sales", "Quantity"],
//     ...data.map((d) => [
//       type === "month" ? `${d._id.month}-${d._id.year}` : d._id,
//       d.totalSales,
//       d.totalQty,
//     ]),
//   ];

//   res.json(chart);
// };

// const getMonthWiseSales = async () => {
//   return await ecommerceOrders.aggregate([
//     {
//       $group: {
//         _id: {
//           year: { $year: "$createdOn" },
//           month: { $month: "$createdOn" },
//         },
//         totalSales: { $sum: "$salePrice" },
//         totalQty: { $sum: "$qty" },
//       },
//     },
//     { $sort: { "_id.year": 1, "_id.month": 1 } },
//   ]);
// };
// const getWeekWiseSales = async () => {
//   return await ecommerceOrders.aggregate([
//     {
//       $group: {
//         _id: {
//           year: { $isoWeekYear: "$createdOn" },
//           week: { $isoWeek: "$createdOn" },
//         },
//         totalSales: { $sum: "$salePrice" },
//         totalQty: { $sum: "$qty" },
//       },
//     },
//     { $sort: { "_id.year": 1, "_id.week": 1 } },
//   ]);
// };
// const getDayWiseSales = async () => {
//   return await ecommerceOrders.aggregate([
//     {
//       $group: {
//         _id: {
//           $dateToString: { format: "%Y-%m-%d", date: "$createdOn" },
//         },
//         totalSales: { $sum: "$salePrice" },
//         totalQty: { $sum: "$qty" },
//       },
//     },
//     { $sort: { _id: 1 } },
//   ]);
// };

const getProductOfMonth = async (dateMatch = {}) => {
  return await ecommerceOrders.aggregate([
    { $match: dateMatch },
    {
      $group: {
        _id: "$productId",
        productName: { $first: "$productName" },
        totalQty: { $sum: "$qty" },
        totalSales: {
          $sum: { $multiply: ["$salePrice", "$qty"] },
        },
        totalOrders: { $sum: 1 },
      },
    },
    { $sort: { totalSales: -1 } },
    { $limit: 5 },
  ]);
};

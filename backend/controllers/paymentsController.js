// import ecommerceOrders from "../modules/ecommerceOrders.js";
// import orderPayment from "../modules/orderPayment.js";

// const getPaymentsData = async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 20;
//     const skip = (page - 1) * limit;

//     const pipeline = [
//       {
//         $lookup: {
//           from: "orderPayment", // 👈 collection name (not model name)
//           localField: "suborderId",
//           foreignField: "suborderId",
//           as: "eCommerceOrder",
//         },
//       },
//       {
//         $unwind: {
//           path: "$eCommerceOrder",
//           preserveNullAndEmptyArrays: false,
//         },
//       },
//       {
//         $skip: skip,
//       },
//       {
//         $limit: limit,
//       },
//     ];

//     const data = await ecommerceOrders.aggregate(pipeline);

//     const total = await ecommerceOrders.countDocuments();
//     const totalPages = Math.ceil(total / limit);

//     res.status(200).json({
//       success: true,
//       page,
//       limit,
//       total,
//       totalPages,
//       data,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // const getPaymentsData = async (req, res) => {
// //   try {
// //     const page = parseInt(req.query.page) || 1; // default page = 1
// //     const limit = parseInt(req.query.limit); // default limit = 20
// //     const skip = (page - 1) * limit;

// //     const total = await orderPayment.countDocuments();

// //     const getAllpayments = await orderPayment
// //       .find()
// //       .skip(skip)
// //       .limit(limit)
// //       .exec();
// //     console.log(getAllpayments, limit, skip, page);

// //     const
// //     const ecommerceOrdersData = await ecommerceOrders.findOne()

// //     // 4️⃣ Total pages
// //     const totalPages = Math.ceil(total / limit);
// //     res.status(200).json({
// //       success: true,
// //       page,
// //       limit,
// //       total,
// //       totalPages,
// //       data: getAllpayments,
// //     });
// //   } catch (err) {
// //     console.log(err);
// //     res.status(500).json({ success: false, message: `Error:${err}` });
// //   }
// // };

// export { getPaymentsData };

import CartSchema from "../modules/cart.js";
import register from "../modules/register.js";

const getAbandoncart = async (req, res) => {
  try {
    const { fromDate, toDate, status } = req.query;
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

    if (status) {
      filter.status = status;
    }
    const total = await CartSchema.countDocuments(filter);

    const abandonCartData = await CartSchema.find(filter)
      .populate("userid", "address fullname city state country") // 👈 attach user data
      .populate("productObjId", "itemName category") // 👈 attach user data
      .skip(skip)
      .limit(limit)
      .exec();

    const totalPages = Math.ceil(total / limit);

    const sumResult = await CartSchema.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          totalQuantitySum: { $sum: { $toDouble: "$quantity" } }, // convert if stored as string
          totalCartValueSum: { $sum: { $toDouble: "$totalPrice" } }, // convert if stored as string
        },
      },
    ]);

    const totalQty = sumResult[0]?.totalQuantitySum || 0;
    const totalVal = sumResult[0]?.totalCartValueSum || 0;

    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      totalQty,
      totalVal,
      data: abandonCartData,
    });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ success: false, message: `Error : ${err.message}` });
  }
};

export { getAbandoncart };

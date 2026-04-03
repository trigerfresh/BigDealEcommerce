import reviews from "../modules/reviews.js";

const getAllPendingReviews = async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;

    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;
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
    filter.verified = 0;
    filter.rejected = 0;
    const total = await reviews.countDocuments(filter);
    const getData = await reviews.find(filter).skip(skip).limit(limit).exec();

    if (!getData) {
      return res.status(404).json({ success: false, message: "Not Found" });
    } else {
      const totalPages = Math.ceil(total / limit);
      res.status(200).json({
        success: true,
        page,
        limit,
        total,
        totalPages,
        data: getData,
      });
    }
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: `Servfer Error : ${err}` });
  }
};

const getDetailsReview = async (req, res) => {
  try {
    const reviewId = req.query.reviewId;
    const findReview = await reviews.findOne({ id: reviewId });
    if (!findReview) {
      return res.status(404).json({ success: false, message: "Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "fetch Successfully", findReview });
    // console.log(reviewId);
  } catch (err) {
    console.log(err);
  }
};

const getAllApprovedReviews = async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;

    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;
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
    filter.rejected = 0;
    filter.verified = 1;

    const total = await reviews.countDocuments(filter);
    const getData = await reviews.find(filter).skip(skip).limit(limit).exec();
    if (!getData) {
      return res.status(404).json({ success: false, message: "Not Found" });
    } else {
      const totalPages = Math.ceil(total / limit);
      res.status(200).json({
        success: true,
        page,
        limit,
        total,
        totalPages,
        data: getData,
      });
    }
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: `Servfer Error : ${err}` });
  }
};

const getAllRejectedReviews = async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;

    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 20; // default limit = 20
    const skip = (page - 1) * limit;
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
    filter.rejected = 1;
    filter.verified = 0;
    const total = await reviews.countDocuments(filter);
    const getData = await reviews.find(filter).skip(skip).limit(limit).exec();

    if (!getData) {
      return res.status(404).json({ success: false, message: "Not Found" });
    } else {
      const totalPages = Math.ceil(total / limit);
      res.status(200).json({
        success: true,
        page,
        limit,
        total,
        totalPages,
        data: getData,
      });
    }
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: `Servfer Error : ${err}` });
  }
};

const rejectReviews = async (req, res) => {
  try {
    const reviewId = req.query.reviewId;
    const findReview = await reviews.findOneAndUpdate(
      { id: reviewId },
      {
        $set: { rejected: 1, verified: 0 },
      },
    );
    if (!findReview) {
      return res.status(404).json({ success: false, message: "Not Found" });
    }
    res.status(200).json({ success: true });
  } catch (err) {
    console.log(err);
  }
};
const approvedReviews = async (req, res) => {
  try {
    const reviewId = req.query.reviewId;
    const findReview = await reviews.findOneAndUpdate(
      { id: reviewId },
      {
        $set: { rejected: 0, verified: 1 },
      },
    );
    if (!findReview) {
      return res.status(404).json({ success: false, message: "Not Found" });
    }
    res.status(200).json({ success: true });
  } catch (err) {
    console.log(err);
  }
};

export {
  getAllRejectedReviews,
  getAllApprovedReviews,
  getAllPendingReviews,
  rejectReviews,
  approvedReviews,
  getDetailsReview,
};

import productDesignType from "../modules/productDesignType.js";

const getCPXData = async (req, res) => {
  try {
    const getData = await productDesignType.find();
    if (!getData) {
      return res
        .status(404)
        .json({ success: false, message: "Data Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Fetch Successfully", getData });
  } catch (err) {
    console.log(err);
  }
};

export { getCPXData };

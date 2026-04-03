import products from "../modules/products.js";
import proSpecifications from "../modules/proSpecifications.js";
import Counter from "../modules/counter.js";

const getProductInfo = async (req, res) => {
  try {
    const productid = req.query.productid;
    if (!productid || productid === "undefined") {
      return res.status(400).json({
        success: false,
        message: "A valid numeric Product ID is required.",
      });
    }
    const findProduct = await products.findOne({ productid });
    if (!findProduct) {
      return res.status(400).json({
        success: false,
        message: "Product Not Found.",
      });
    }
    const productID = findProduct._id;
    const findProSpec = await proSpecifications.findOne({
      productid: productID,
    });
    if (!findProSpec) {
      return res.status(404).json({
        success: false,
        message: "Product Specification not found",
      });
    }
    res
      .status(200)
      .json({ success: true, message: "ProductSpecifications", findProSpec });
  } catch (err) {
    console.log(err);
  }
};

const addProductSpecifications = async (req, res) => {
  try {
    // Destructure directly from the new object structure
    const { productid, specifications } = req.body;

    if (!productid || !specifications) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required data" });
    }

    // 1. Get Product _id
    const findProduct = await products
      .findOne({ productid: productid })
      .select("_id");
    if (!findProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    // 2. Check for duplicates
    const alreadyExists = await proSpecifications.exists({
      productid: findProduct,
    });

    console.log(findProduct);

    if (alreadyExists) {
      return res
        .status(409)
        .json({ success: false, message: "Specs already exist. Use Update." });
    }

    // 3. Prepare parallel arrays for the schema
    const labelNames = specifications.map((s) => s.labelName);
    const labelValues = specifications.map((s) => s.labelData);

    // 4. Atomic Counter
    const counter = await Counter.findOneAndUpdate(
      { name: "pro_specifications_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    // 5. Save
    const newSpec = new proSpecifications({
      id: counter.seq,
      productid: findProduct._id,
      labelName: labelNames,
      labelValue: labelValues,
    });

    await newSpec.save();
    res
      .status(201)
      .json({ success: true, message: "Specifications added successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

const updateProSpec = async (req, res) => {
  try {
    const { productId, specs } = req.body;
    console.log(productId, specs);
    // Convert objects back to parallel arrays if your schema uses them
    const labelNames = specs.map((s) => s.labelName);
    const labelValues = specs.map((s) => s.labelData);

    const findProduct = await products
      .find({ productid: productId })
      .select("_id");
    const updated = await proSpecifications.findOneAndUpdate(
      { productid: findProduct },
      {
        $set: {
          labelName: labelNames,
          labelValue: labelValues,
        },
      },
      { new: true }
    );

    res.json({ success: true, message: "Updated successfully", updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export { getProductInfo, addProductSpecifications, updateProSpec };

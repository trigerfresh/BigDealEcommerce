import Service from "../modules/service.js";

const getAllServiceList = async (req, res) => {
  try {
    const getAll = await Service.find();
    res.json(getAll);
  } catch (err) {
    console.log(err);
  }
};

const getServiceDetails = async (req, res) => {
  try {
    const serviceId = req.query.serviceId;
    if (!serviceId) {
      res.json({ success: false, message: "Service Id is not Valed" });
    }
    const serviceDetails = await Service.findOne({ id: serviceId });
    if (!serviceDetails) {
      res.json({ success: false, message: "Data Not Found" });
    }
    res.json({ success: true, message: "Service data", serviceDetails });
  } catch (err) {
    console.log(err);
  }
};

export { getAllServiceList, getServiceDetails };

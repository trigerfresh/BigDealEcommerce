import citySchema from "../modules/city.js";
import state from "../modules/state.js";

const getAllCityList = async (req, res) => {
  try {
    const stateName = req.query.stateName;
    const findStateId = await state.findOne({ stateName });
    const getAll = await citySchema.find({ stateId: findStateId.id });
    res.json(getAll);
  } catch (err) {
    console.log(err);
  }
};

export { getAllCityList };

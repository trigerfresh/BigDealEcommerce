import state from "../modules/state.js";
import country from "../modules/country.js";

const getAllStateName = async (req, res) => {
  try {
    let countryName = req.query.countryName;
    const findCountryId = await country.findOne({ countryName });
    const getAll = await state.find({ countryId: findCountryId.id });
    res.json(getAll);
  } catch (err) {
    console.log(err);
  }
};

export { getAllStateName };

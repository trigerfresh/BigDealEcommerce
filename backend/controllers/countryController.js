import country from "../modules/country.js";

const getAllCountryName = async (req, res) => {
  try {
    const getAll = await country.find();
    res.json(getAll);
  } catch (err) {
    console.log(err);
  }
};

export { getAllCountryName };

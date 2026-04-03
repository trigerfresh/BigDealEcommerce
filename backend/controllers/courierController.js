import Courier from "../modules/courier.js";

const saveCourier = async (req, res) => {
  try {
    const data = req.body;

    const counter = await Counter.findOneAndUpdate(
      { name: "courier_id" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );

    const courierDoc = new Courier({
      id: counter.seq,
      courierName: data.courier_name,

      contact: {
        contprname: data.contprname,
        contprno1: data.contprno1,
        contprno2: data.contprno2,
        offadd: data.offadd,
        email: data.email,
      },

      prepaid: {
        names: {
          zone1: data.pname_zone1,
          zone2: data.pname_zone2,
          zone3: data.pname_zone3,
          zone4: data.pname_zone4,
          zone5: data.pname_zone5,
          zone6: data.pname_zone6,
        },
        tat: {
          zone1: data.ptat_zon1,
          zone2: data.ptat_zon2,
          zone3: data.ptat_zon3,
          zone4: data.ptat_zon4,
          zone5: data.ptat_zon5,
          zone6: data.ptat_zon6,
        },
        weight: {
          zone1: data.pweight_zone1,
          zone2: data.pweight_zone2,
          zone3: data.pweight_zone3,
          zone4: data.pweight_zone4,
          zone5: data.pweight_zone5,
          zone6: data.pweight_zone6,
        },
        charges: {
          zone1: data.pcharges_zone1,
          zone2: data.pcharges_zone2,
          zone3: data.pcharges_zone3,
          zone4: data.pcharges_zone4,
          zone5: data.pcharges_zone5,
          zone6: data.pcharges_zone6,
        },
      },

      cod: {
        names: {
          zone1: data.cname_zone1,
          zone2: data.cname_zone2,
          zone3: data.cname_zone3,
          zone4: data.cname_zone4,
          zone5: data.cname_zone5,
          zone6: data.cname_zone6,
        },
        tat: {
          zone1: data.ctat_zon1,
          zone2: data.ctat_zon2,
          zone3: data.ctat_zon3,
          zone4: data.ctat_zon4,
          zone5: data.ctat_zon5,
          zone6: data.ctat_zon6,
        },
        weight: {
          zone1: data.cweight_zone1,
          zone2: data.cweight_zone2,
          zone3: data.cweight_zone3,
          zone4: data.cweight_zone4,
          zone5: data.cweight_zone5,
          zone6: data.cweight_zone6,
        },
        charges: {
          zone1: data.ccharges_zone1,
          zone2: data.ccharges_zone2,
          zone3: data.ccharges_zone3,
          zone4: data.ccharges_zone4,
          zone5: data.ccharges_zone5,
          zone6: data.ccharges_zone6,
        },
      },

      branchId: data.branchId || 1,
      companyId: data.companyId || 1,
    });
    await courierDoc.save();

    res.json({ success: true, message: "Courier saved successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateCourierData = async (req, res) => {
  try {
    const data = req.body;

    const { id } = data;

    const findCourierAndUpdate = await Courier.findOneAndUpdate(
      { id },
      {
        $set: {
          courierName: data.courier_name,

          contact: {
            contprname: data.contprname,
            contprno1: data.contprno1,
            contprno2: data.contprno2,
            offadd: data.offadd,
            email: data.email,
          },

          prepaid: {
            names: {
              zone1: data.pname_zone1,
              zone2: data.pname_zone2,
              zone3: data.pname_zone3,
              zone4: data.pname_zone4,
              zone5: data.pname_zone5,
              zone6: data.pname_zone6,
            },
            tat: {
              zone1: data.ptat_zon1,
              zone2: data.ptat_zon2,
              zone3: data.ptat_zon3,
              zone4: data.ptat_zon4,
              zone5: data.ptat_zon5,
              zone6: data.ptat_zon6,
            },
            weight: {
              zone1: data.pweight_zone1,
              zone2: data.pweight_zone2,
              zone3: data.pweight_zone3,
              zone4: data.pweight_zone4,
              zone5: data.pweight_zone5,
              zone6: data.pweight_zone6,
            },
            charges: {
              zone1: data.pcharges_zone1,
              zone2: data.pcharges_zone2,
              zone3: data.pcharges_zone3,
              zone4: data.pcharges_zone4,
              zone5: data.pcharges_zone5,
              zone6: data.pcharges_zone6,
            },
          },
          cod: {
            names: {
              zone1: data.cname_zone1,
              zone2: data.cname_zone2,
              zone3: data.cname_zone3,
              zone4: data.cname_zone4,
              zone5: data.cname_zone5,
              zone6: data.cname_zone6,
            },
            tat: {
              zone1: data.ctat_zon1,
              zone2: data.ctat_zon2,
              zone3: data.ctat_zon3,
              zone4: data.ctat_zon4,
              zone5: data.ctat_zon5,
              zone6: data.ctat_zon6,
            },
            weight: {
              zone1: data.cweight_zone1,
              zone2: data.cweight_zone2,
              zone3: data.cweight_zone3,
              zone4: data.cweight_zone4,
              zone5: data.cweight_zone5,
              zone6: data.cweight_zone6,
            },
            charges: {
              zone1: data.ccharges_zone1,
              zone2: data.ccharges_zone2,
              zone3: data.ccharges_zone3,
              zone4: data.ccharges_zone4,
              zone5: data.ccharges_zone5,
              zone6: data.ccharges_zone6,
            },
          },
        },
      },
      { new: true },
    );

    if (!findCourierAndUpdate) {
      return res.status(404).json({ sucess: false, message: "Not Found" });
    }

    res.json({ success: true, message: "Courier Updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllCouriersOption = async (req, res) => {
  try {
    const getAllData = await Courier.find({ active: "1" });

    if (!getAllData) {
      return res
        .status(404)
        .json({ success: false, message: "Couriers Not Found" });
    }
    res.json({ success: true, message: "fetch Data Successfully", getAllData });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: `error : ${err}` });
  }
};

const deleteCourier = async (req, res) => {
  try {
    const courierId = req.query.courierId;

    const deleteCourier = await Courier.findOneAndUpdate(
      { id: courierId },
      { $set: { active: "0" } },
    );

    if (!deleteCourier) {
      return res
        .status(404)
        .json({ success: false, message: "Courier Not Found" });
    }

    res.json({ success: true, message: "Delete Successfully", deleteCourier });
  } catch (err) {
    console.log(err);
  }
};

const getAllDeleteCouriers = async (req, res) => {
  try {
    const getAllData = await Courier.find({ active: "0" });

    console.log(getAllData);

    if (!getAllData) {
      return res
        .status(404)
        .json({ success: false, message: "Couriers Not Found" });
    }
    res.json({ success: true, message: "fetch Data Successfully", getAllData });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: `error : ${err}` });
  }
};

export {
  saveCourier,
  getAllCouriersOption,
  updateCourierData,
  deleteCourier,
  getAllDeleteCouriers,
};

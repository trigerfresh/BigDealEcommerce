import mongoose from "mongoose";

const CitySchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },

    active: {
      type: String,
      enum: ["0", "1"],
      default: "1",
    },

    stateId: {
      type: Number,
      required: true,
    },

    stateName: {
      type: String,
      required: true,
      trim: true,
    },

    cityName: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: false, // you are manually handling createdOn, modifiedOn
    versionKey: false,
  }
);

export default mongoose.model("CitySchema", CitySchema, "cityList");

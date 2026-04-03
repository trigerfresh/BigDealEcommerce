import mongoose from "mongoose";

const CountrySchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },

    active: {
      type: String, // keeping as string because DB has "0" / "1"
      enum: ["0", "1"],
      default: "1",
    },

    countryCode: {
      type: String,
      trim: true,
      uppercase: true,
      maxlength: 5,
      required: true,
    },

    countryName: {
      type: String,
      trim: true,
      required: true,
    },

    whoRegion: {
      type: String,
      trim: true,
    },

    wbiGroup: {
      type: String,
      trim: true,
    },

    currencyName: {
      type: String,
      trim: true,
    },

    currencyCode: {
      type: String,
      trim: true,
      uppercase: true,
      maxlength: 5,
    },

    currencyIcon: {
      type: String,
      default: null,
    },

    countryCodeNumber: {
      type: String,
      trim: true,
    },

    createdBy: {
      type: Number,
      default: null,
    },

    modifiedBy: {
      type: Number,
      default: null,
    },

    disabledBy: {
      type: Number,
      default: null,
    },

    createdOn: {
      type: Date,
      default: Date.now,
    },

    modifiedOn: {
      type: Date,
      default: null,
    },

    disabledOn: {
      type: Date,
      default: null,
    },
  },
  {
    collection: "countryList",
    versionKey: false,
  }
);

export default mongoose.model("Country", CountrySchema);

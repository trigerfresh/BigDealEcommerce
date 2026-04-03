import mongoose from "mongoose";

const stateSchema = new mongoose.Schema(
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

    countryId: {
      type: Number,
      required: true,
    },

    countryCode: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    stateName: {
      type: String,
      required: true,
      trim: true,
    },

    whoRegion: {
      type: String,
      default: null,
    },

    wbiGroup: {
      type: String,
      default: null,
    },

    currencyName: {
      type: String,
      default: null,
    },

    currencyCode: {
      type: String,
      default: null,
      uppercase: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    createdOn: {
      type: Date,
      required: true,
    },

    modifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    modifiedOn: {
      type: Date,
      default: null,
    },

    disabledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    disabledOn: {
      type: Date,
      default: null,
    },

    currencyIcon: {
      type: String,
      default: null,
    },

    countryCodeNumber: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: false, // you are manually handling createdOn, modifiedOn
    versionKey: false,
  }
);

export default mongoose.model("State", stateSchema, "stateList");

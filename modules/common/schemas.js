import mongoose, { modelNames } from "mongoose";

const addressSchema=new mongoose.Schema({
    street: {
      type: String,
      required: true,
      trim: true
    },

    city: {
      type: String,
      required: true,
      trim: true
    },

    state: {
      type: String,
      required: true,
      trim: true
    },

    country: {
      type: String,
      default: "India"
    },

    pincode: {
      type: String,
      required: true,
      match: /^[1-9][0-9]{5}$/
    }
});

export {addressSchema};
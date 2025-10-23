const mongoose = require("mongoose");

const BrandSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Marka nomi kiritilishi kerak"],
    unique: true
  },
  country: {
    type: String
  },
  logo: {
    type: String,
    default: ""
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = BrandSchema;

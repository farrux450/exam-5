const mongoose = require("mongoose");

const CarSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Mashina nomi kiritilishi kerak"],
    trim: true
  },
  brand: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Brand",
    required: [true, "Mashina markasi kerak"]
  },
  year: {
    type: Number,
    required: [true, "Yil kiritilishi kerak"]
  },
  price: {
    type: Number,
    required: [true, "Narx kiritilishi kerak"]
  },
  color: {
    type: String,
    default: "white"
  },
  description: {
    type: String,
    maxlength: 500
  },
  images: {
    exterior: { type: String, default: "" }, 
    interior: { type: String, default: "" }  
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = CarSchema;

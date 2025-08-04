const { Schema, model } = require("mongoose");

const PositionSchema = new Schema({
  product: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  qty: {
    type: Number,
    required: true,
    min: 1,
  },
  avg: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  net: {
    type: String,
    default: "0",
  },
  day: {
    type: String,
    default: new Date().toISOString().split("T")[0], // Default to today's date
  },
  isLoss: {
    type: Boolean,
    default: false,
  },
});
module.exports = model("position", PositionSchema);

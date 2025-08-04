const { Schema ,model } = require("mongoose");

const HoldingSchema = new Schema({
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
    default: new Date().toISOString().split("T")[0],
  },
});


module.exports = model("holding", HoldingSchema);


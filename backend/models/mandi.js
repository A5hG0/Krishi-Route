const mongoose = require("mongoose");

const mandiSchema = new mongoose.Schema({
  name: String,
  location: {
    lat: Number,
    lng: Number
  },
  prices: {
    onion: Number,
    wheat: Number,
    tomato: Number
  }
});

module.exports = mongoose.model("Mandi", mandiSchema);

const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Event",
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  tickets: {
    type: Number,
    required: true,
    min: 1,
    max: 10,
  },
});

module.exports = mongoose.model("Booking", bookingSchema);

const Booking = require("../models/Booking");
const Event = require("../models/Event");

const bookingPopulation = [
  { path: "event", populate: { path: "venue" } },
  { path: "user", select: "name email" },
];

const isOwner = (booking, user) => booking.user.equals(user._id);

exports.allBookings = async (req, res) => {
  try {
    const requestQuery =
      req.user.role === "admin" ? {} : { user: req.user._id };
    const bookings = await Booking.find(requestQuery).populate(bookingPopulation);
    res.json(bookings);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }
    if (req.user.role !== "admin" && !isOwner(booking, req.user)) {
      return res.status(403).json({ error: "This is not your booking" });
    }

    await booking.populate(bookingPopulation);
    if (!booking.event) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.createBooking = async (req, res) => {
  try {
    const event = await Event.findById(req.body.event);
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    const booking = new Booking({
      event: req.body.event,
      user: req.user._id,
      tickets: req.body.tickets,
    });
    await booking.save();
    await booking.populate(bookingPopulation);
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }
    if (!isOwner(booking, req.user)) {
      return res.status(403).json({ error: "This is not your booking" });
    }

    booking.tickets = req.body.tickets;
    await booking.save();
    await booking.populate(bookingPopulation);
    res.json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }
    if (req.user.role !== "admin" && !isOwner(booking, req.user)) {
      return res.status(403).json({ error: "This is not your booking" });
    }

    await booking.populate(bookingPopulation);
    await booking.deleteOne();
    res.json({ message: "Booking deleted successfully", booking });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

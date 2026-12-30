const express = require("express");
const auth = require("../middlewares/auth");
const bookingController = require("../controllers/booking_controller");

const router = express.Router();

router.use(auth);

router.get("/", bookingController.allBookings);
router.get("/:id", bookingController.getBookingById);
router.post("/", bookingController.createBooking);
router.put("/:id", bookingController.updateBooking);
router.delete("/:id", bookingController.deleteBooking);

module.exports = router;

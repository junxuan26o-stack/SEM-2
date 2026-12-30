const express = require("express");
const userController = require("../controllers/user_controller");
const auth = require("../middlewares/auth");

const router = express.Router();

router.post("/register", userController.register);
router.post("/login", userController.login);
router.get("/me", auth, userController.me);

module.exports = router;

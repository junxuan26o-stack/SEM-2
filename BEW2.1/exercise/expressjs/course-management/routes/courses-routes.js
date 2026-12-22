const express = require("express")
const course_controller = require("../controllers/course-controllers")

const router = express.Router()

router.use(express.json())

router.post("/", course_controller.createCourse)
router.put("/:id", course_controller.updateCourse)

module.exports = router
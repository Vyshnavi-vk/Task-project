const express = require("express")
const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  completeTask
} = require("../controllers/taskController")
const verifyToken = require("../middleware/authMiddleware")

const router = express.Router()

router.use(verifyToken)

router.post("/", createTask)
router.get("/", getTasks)
router.get("/:id", getTask)
router.patch("/:id", updateTask)
router.delete("/:id", deleteTask)
router.patch("/:id/complete", completeTask)

module.exports = router
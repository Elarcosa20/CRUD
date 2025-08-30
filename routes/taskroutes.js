// @ts-nocheck
const express = require("express");
const {
  getTask,
  createdTask,
  updateTask,
  deleteTask,
  searchByTaskByTitle,
  getTaskById,
} = require("../controller/taskcontroller.js");

const router = express.Router();

router.get("/", getTask);
router.post("/", createdTask);
router.get("/search", searchByTaskByTitle);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.get("/:id", getTaskById);

module.exports = router;

const express = require("express");
const router = express.Router();
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const {
  createTaskValidator,
  updateTaskValidator,
} = require("../validators/taskValidators");
const { validateMongoId } = require("../validators/validateObjectId");
const handleValidationResults = require("../validators/validationResult");

router.get("/", getAllTasks);

router.get("/:id", validateMongoId("id"), handleValidationResults, getTaskById);

router.post("/", createTaskValidator, handleValidationResults, createTask);

router.put(
  "/:id",
  validateMongoId("id"),
  updateTaskValidator,
  handleValidationResults,
  updateTask
);

router.delete(
  "/:id",
  validateMongoId("id"),
  handleValidationResults,
  deleteTask
);

module.exports = router;

const Task = require("../models/Task");
const HttpError = require("../util/HttpError");

// Get all tasks (with populated user relations)
const getAllTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo", "name email role")
      .populate("collaborators", "name email role");
    res.status(200).json({
      status: "success",
      count: tasks.length,
      data: tasks,
    });
  } catch (err) {
    next(err);
  }
};

// Get single task by id
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assignedTo", "name email role")
      .populate("collaborators", "name email role");

    if (!task) {
      return next(new HttpError(404, "Task not found"));
    }

    res.status(200).json({
      status: "success",
      data: task,
    });
  } catch (err) {
    next(err);
  }
};

// Create new task
const createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    const populatedTask = await task.populate([
      { path: "assignedTo", select: "name email role" },
      { path: "collaborators", select: "name email role" },
    ]);

    res.status(201).json({
      status: "success",
      data: populatedTask,
    });
  } catch (err) {
    next(err);
  }
};

// Update task
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("assignedTo", "name email role")
      .populate("collaborators", "name email role");

    if (!task) {
      return next(new HttpError(404, "Task not found"));
    }

    res.status(200).json({
      status: "success",
      data: task,
    });
  } catch (err) {
    next(err);
  }
};

// Delete task
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return next(new HttpError(404, "Task not found"));
    }

    res.status(200).json({
      status: "success",
      message: "Task deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};

const { body } = require("express-validator");

const createTaskValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required"),
  body("description")
    .optional()
    .trim(),
  body("status")
    .optional()
    .trim()
    .isIn(["created", "in progress", "done"])
    .withMessage("Status must be 'created', 'in progress', or 'done'"),
  body("priority")
    .optional()
    .isInt({ min: 1, max: 10 })
    .withMessage("Priority must be an integer between 1 and 10"),
  body("dueDate")
    .optional()
    .isISO8601()
    .withMessage("Due date must be a valid date format (ISO 8601)"),
  body("assignedTo")
    .optional()
    .isMongoId()
    .withMessage("assignedTo must be a valid User ID"),
  body("collaborators")
    .optional()
    .isArray()
    .withMessage("collaborators must be an array of User IDs"),
  body("collaborators.*")
    .optional()
    .isMongoId()
    .withMessage("Each collaborator must be a valid User ID"),
];

const updateTaskValidator = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty"),
  body("description")
    .optional()
    .trim(),
  body("status")
    .optional()
    .trim()
    .isIn(["created", "in progress", "done"])
    .withMessage("Status must be 'created', 'in progress', or 'done'"),
  body("priority")
    .optional()
    .isInt({ min: 1, max: 10 })
    .withMessage("Priority must be an integer between 1 and 10"),
  body("dueDate")
    .optional()
    .isISO8601()
    .withMessage("Due date must be a valid date format (ISO 8601)"),
  body("assignedTo")
    .optional()
    .isMongoId()
    .withMessage("assignedTo must be a valid User ID"),
  body("collaborators")
    .optional()
    .isArray()
    .withMessage("collaborators must be an array of User IDs"),
  body("collaborators.*")
    .optional()
    .isMongoId()
    .withMessage("Each collaborator must be a valid User ID"),
];

module.exports = {
  createTaskValidator,
  updateTaskValidator,
};

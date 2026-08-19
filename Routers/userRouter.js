const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");
const {
  createUserValidator,
  updateUserValidator,
} = require("../validators/userValidators");
const { validateMongoId } = require("../validators/validateObjectId");
const handleValidationResults = require("../validators/validationResult");

router.get("/", getAllUsers);

router.get("/:id", validateMongoId("id"), handleValidationResults, getUserById);

router.post("/", createUserValidator, handleValidationResults, createUser);

router.put(
  "/:id",
  validateMongoId("id"),
  updateUserValidator,
  handleValidationResults,
  updateUser
);

router.delete(
  "/:id",
  validateMongoId("id"),
  handleValidationResults,
  deleteUser
);

module.exports = router;

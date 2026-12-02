const express = require("express");
const router = express.Router();
const {
  validateQueryParams,
  validateReqParams,
  validateReqBody,
} = require("./task.validator");
const {
  findTasks,
  findTaskById,
  createTask,
  updateTaskById,
  deleteTaskById,
} = require("./task.controller");

router.get("/", validateQueryParams, findTasks);
router.get("/:taskId", validateReqParams, findTaskById);
router.post("/", validateReqBody, createTask);
router.put("/:taskId", validateReqParams, validateReqBody, updateTaskById);
router.delete("/:taskId", validateReqParams, deleteTaskById);

module.exports = router;

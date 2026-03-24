const express = require("express");
const router = express.Router();
const controller = require("../controllers/applicationController");
const { requireAuth } = require("./middleware/authMiddleware");

router.use(requireAuth);

router.post("/", controller.create);
router.get("/", controller.list);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

router.post("/:id/interviews", controller.addInterview);
router.post("/:id/tasks", controller.addTask);
router.patch("/:id/tasks/:taskId", controller.toggleTask);

module.exports = router;
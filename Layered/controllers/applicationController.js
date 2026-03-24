const service = require("../services/applicationService");

async function create(req, res) {
  const app = await service.createApplication(req.userId, req.body);
  res.json(app);
}

async function list(req, res) {
  const apps = await service.getApplications(req.userId);
  res.json(apps);
}

async function update(req, res) {
  const updated = await service.updateApplication(
    req.userId,
    req.params.id,
    req.body
  );
  res.json(updated);
}

async function remove(req, res) {
  await service.deleteApplication(req.userId, req.params.id);
  res.json({ message: "Deleted" });
}

async function addInterview(req, res) {
  const app = await service.addInterview(
    req.userId,
    req.params.id,
    req.body
  );
  res.json(app);
}

async function addTask(req, res) {
  const app = await service.addTask(
    req.userId,
    req.params.id,
    req.body
  );
  res.json(app);
}

async function toggleTask(req, res) {
  const app = await service.toggleTask(
    req.userId,
    req.params.id,
    req.params.taskId
  );
  res.json(app);
}

module.exports = {
  create,
  list,
  update,
  remove,
  addInterview,
  addTask,
  toggleTask
};
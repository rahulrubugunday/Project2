const Application = require("../models/Application");

async function create(req, res) {
  const app = await Application.create({
    userId: req.userId,
    ...req.body
  });
  res.json(app);
}

async function list(req, res) {
  const apps = await Application.find({ userId: req.userId });
  res.json(apps);
}

async function update(req, res) {
  const updated = await Application.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body,
    { new: true }
  );
  res.json(updated);
}

async function remove(req, res) {
  await Application.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId
  });
  res.json({ message: "Deleted" });
}

async function addInterview(req, res) {
  const app = await Application.findOne({
    _id: req.params.id,
    userId: req.userId
  });

  app.interviews.push(req.body);
  await app.save();

  res.json(app);
}

async function addTask(req, res) {
  const app = await Application.findOne({
    _id: req.params.id,
    userId: req.userId
  });

  app.tasks.push(req.body);
  await app.save();

  res.json(app);
}

async function toggleTask(req, res) {
  const app = await Application.findOne({
    _id: req.params.id,
    userId: req.userId
  });

  const task = app.tasks.id(req.params.taskId);
  task.done = !task.done;

  await app.save();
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
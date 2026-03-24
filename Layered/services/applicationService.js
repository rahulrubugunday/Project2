const Application = require("../models/application");

async function createApplication(userId, data) {
  return await Application.create({
    userId,
    ...data
  });
}

async function getApplications(userId) {
  return await Application.find({ userId });
}

async function updateApplication(userId, id, data) {
  return await Application.findOneAndUpdate(
    { _id: id, userId },
    data,
    { new: true }
  );
}

async function deleteApplication(userId, id) {
  return await Application.findOneAndDelete({ _id: id, userId });
}

async function addInterview(userId, id, interview) {
  const app = await Application.findOne({ _id: id, userId });
  app.interviews.push(interview);
  return await app.save();
}

async function addTask(userId, id, task) {
  const app = await Application.findOne({ _id: id, userId });
  app.tasks.push(task);
  return await app.save();
}

async function toggleTask(userId, id, taskId) {
  const app = await Application.findOne({ _id: id, userId });
  const task = app.tasks.id(taskId);
  task.done = !task.done;
  return await app.save();
}

module.exports = {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication,
  addInterview,
  addTask,
  toggleTask
};
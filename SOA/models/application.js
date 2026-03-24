const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({
  roundName: String,
  dateTime: Date,
  mode: String,
  locationLink: String
});

const taskSchema = new mongoose.Schema({
  title: String,
  dueDate: Date,
  done: { type: Boolean, default: false }
});

const applicationSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  company: String,
  role: String,
  status: {
    type: String,
    enum: ["Draft", "Applied", "Interviewing", "Offer", "Rejected", "Accepted"],
    default: "Draft"
  },
  interviews: [interviewSchema],
  tasks: [taskSchema]
}, { timestamps: true });

module.exports = mongoose.model("Application", applicationSchema);
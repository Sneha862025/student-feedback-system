const Feedback = require("../models/Feedback");

const addFeedback = async (req, res) => {
  const { facultyName, rating, message } = req.body;

  const feedback = await Feedback.create({
    student: req.user.id,
    facultyName,
    rating,
    message,
  });

  res.json(feedback);
};

const getAllFeedback = async (req, res) => {
  const feedback = await Feedback.find().populate("student", "name email");
  res.json(feedback);
};


module.exports = {
  addFeedback,
  getAllFeedback,
};

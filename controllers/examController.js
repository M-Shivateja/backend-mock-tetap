const Exam =
  require("../models/Exam");

const getExams = async (
  req,
  res
) => {
  try {

   console.log(
  typeof Exam.find
);

const exams =
  await Exam.find();

    res.json(exams);

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }
};

const createExam = async (
  req,
  res
) => {
  try {

    const exam =
      await Exam.create({
        title:
          req.body.title,

        description:
          req.body.description,

        duration:
          req.body.duration,

        totalQuestions: 0,
      });

    res.status(201).json(
      exam
    );

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }
};

module.exports = {
  getExams,
  createExam,
};
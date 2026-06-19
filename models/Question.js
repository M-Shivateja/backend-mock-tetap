const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    questionNo: Number,
    questionEn: String,
    questionTe: String,
    options: [
      {
        en: String,
        te: String,
      },
    ],
    answer: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Question", questionSchema);

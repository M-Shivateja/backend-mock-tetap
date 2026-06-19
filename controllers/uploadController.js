// const {
//   extractTextFromPDF,
// } = require(
//   "../services/pdfService"
// );
// const {
//   parseQuestions,
// } = require(
//   "../services/parserService"
// );

// const {
//   extractOCRText,
// } = require(
//   "../services/ocrService"
// );
// const Question =
//   require("../models/Question");
// const uploadPDF = async (
//   req,
//   res
// ) => {
//   try {

//     if (!req.file) {
//       return res
//         .status(400)
//         .json({
//           message:
//             "No file uploaded",
//         });
//     }
//     console.log(
//       "PDF EXTRACTION CONTROLLER HIT"
//     );
// const text =
//   await extractOCRText(
//     req.file.path
//   );

//   const fs = require("fs");

// fs.writeFileSync(
//   "ocr-output.txt",
//   text
// );
// const questions =
//   parseQuestions(text);
// console.log(
//   questions[0]
// );  
// await Question.deleteMany({});
// await Question.insertMany(
//   questions.map((q) => ({
//     questionNo:
//       q.questionNo,

//     questionText:
//       q.questionText,

//     options:
//       q.options,
//   }))
// );
// console.log(
//   "Questions Found:",
//   questions.length
// );

// res.json({
//   success: true,
//   characters: text.length,
//   preview: text.substring(
//     0,
//     5000
//   ),
// });

//   } catch (error) {

//     res.status(500).json({
//       message:
//         error.message,
//     });

//   }
// };

// module.exports = {
//   uploadPDF,
// };

// const {
//   parseQuestions,
// } = require(
//   "../services/parserService"
// );

// const {
//   extractOCRText,
// } = require(
//   "../services/ocrService"
// );

// const Question =
//   require("../models/Question");

// const fs =
//   require("fs");

// const uploadPDF = async (
//   req,
//   res
// ) => {
//   try {

//     if (!req.file) {
//       return res
//         .status(400)
//         .json({
//           message:
//             "No file uploaded",
//         });
//     }

//     console.log(
//       "PDF EXTRACTION CONTROLLER HIT"
//     );

//     const text =
//       await extractOCRText(
//         req.file.path
//       );

//     fs.writeFileSync(
//       "ocr-output.txt",
//       text
//     );

//     const questions =
//       parseQuestions(
//         text
//       );

//     console.log(
//       "Questions Found:",
//       questions.length
//     );

//     console.log(
//       "First Question:"
//     );

//     console.log(
//       JSON.stringify(
//         questions[0],
//         null,
//         2
//       )
//     );

//     await Question.deleteMany(
//       {}
//     );

//     await Question.insertMany(
//       questions
//     );

//     const count =
//       await Question.countDocuments();

//     console.log(
//       "Saved Questions:",
//       count
//     );

//     res.json({
//       success: true,
//       totalQuestions:
//         questions.length,
//       savedQuestions:
//         count,
//       sample:
//         questions[0],
//     });

//   } catch (error) {

//     console.error(
//       error
//     );

//     res.status(500).json({
//       message:
//         error.message,
//     });

//   }
// };

// module.exports = {
//   uploadPDF,
// };



const {
  parseQuestions,
} = require(
  "../services/parserService"
);

const {
  extractOCRText,
} = require(
  "../services/ocrService"
);

const Question =
  require(
    "../models/Question"
  );

const fs =
  require("fs");

const uploadPDF = async (
  req,
  res
) => {
  try {

    if (!req.file) {
      return res
        .status(400)
        .json({
          message:
            "No file uploaded",
        });
    }

    console.log(
      "PDF EXTRACTION CONTROLLER HIT"
    );

    const text =
      await extractOCRText(
        req.file.path
      );

      const lines =
  text.split("\n");

for (let i = 0; i < 50; i++) {
  console.log(
    i,
    lines[i]
  );
}

    fs.writeFileSync(
      "ocr-output.txt",
      text
    );

    const questions =
      parseQuestions(
        text
      );

    console.log(
      "Questions Found:",
      questions.length
    );
  console.log(
  questions
    .slice(0, 10)
    .map(q => ({
      no: q.questionNo,
      firstLine:
        (q.questionEn || q.questionTe || "")
          .split("\n")[0]
    }))
);
    // console.log(
    //   "First Question:"
    // );

    // console.log(
    //   questions[0]
    // );

    await Question.deleteMany(
      {}
    );

    await Question.insertMany(
      questions
    );

    const count =
      await Question.countDocuments();

    console.log(
      "Saved Questions:",
      count
    );

    res.json({
      success: true,
      questionsFound:
        questions.length,
      questionsSaved:
        count,
      sample:
        questions[0],
    });

  } catch (error) {

    console.error(
      error
    );

    res.status(500).json({
      message:
        error.message,
    });

  }
};

module.exports = {
  uploadPDF,
};
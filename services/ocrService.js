// const { execSync } = require("child_process");const Tesseract = require("tesseract.js");
// const fs = require("fs");
// const path = require("path");

// const extractOCRText = async (pdfPath) => {

//   const outputDir =
//     path.join(__dirname, "../ocr-output");

//   if (!fs.existsSync(outputDir)) {
//     fs.mkdirSync(outputDir);
//   }

//   const options = {
//     format: "png",
//     out_dir: outputDir,
//     out_prefix: "page",
//     page: null,
//   };

//   console.log("Converting PDF Pages...");
//   fs.rmSync(
//   outputDir,
//   {
//     recursive: true,
//     force: true,
//   }
// );

// fs.mkdirSync(
//   outputDir,
//   {
//     recursive: true,
//   }
// );

// execSync(
//   `pdftoppm -png "${pdfPath}" "${outputDir}/page"`
// );

// console.log(
//   "PDF Conversion Completed"
// );
//   const files = fs
//     .readdirSync(outputDir)
//     .filter((file) =>
//       file.endsWith(".png")
//     )
//     .sort();

//   let fullText = "";

//  for (const file of files.slice(0, 1)) {

//     const imagePath =
//       path.join(outputDir, file);

//     console.log(
//       `OCR Processing ${file}`
//     );

//     const result =
//       await Tesseract.recognize(
//         imagePath,
//         "eng+tel"
//       );

//     fullText +=
//       result.data.text + "\n";

//   }

//   return fullText;
// };

// module.exports = {
//   extractOCRText,
// };

const { execSync } = require("child_process");
const Tesseract = require("tesseract.js");
const fs = require("fs");
const path = require("path");

const extractOCRText = async (pdfPath) => {

  const outputDir =
    path.join(
      __dirname,
      "../ocr-output"
    );

  console.log(
    "Converting PDF Pages..."
  );

  // Clean old images
  fs.rmSync(
    outputDir,
    {
      recursive: true,
      force: true,
    }
  );

  fs.mkdirSync(
    outputDir,
    {
      recursive: true,
    }
  );

  // Convert PDF -> PNG
  execSync(
    `pdftoppm -png "${pdfPath}" "${outputDir}/page"`
  );

  console.log(
    "PDF Conversion Completed"
  );

  const files = fs
    .readdirSync(outputDir)
    .filter((file) =>
      file.endsWith(".png")
    )
    .sort();

  console.log(
    `Images Generated: ${files.length}`
  );

  let fullText = "";

  // OCR only first page for testing
 for (const file of files)  {

    const imagePath =
      path.join(
        outputDir,
        file
      );

    console.log(
      `OCR Processing ${file}`
    );

    const start =
      Date.now();

    const result =
      await Tesseract.recognize(
        imagePath,
        "eng+tel"
      );

    console.log(
      `${file} completed in ${
        Math.round(
          (Date.now() - start) /
            1000
        )
      } sec`
    );

    fullText +=
      result.data.text +
      "\n";
  }

  console.log(
    "OCR Completed"
  );

  return fullText;
};

module.exports = {
  extractOCRText,
};
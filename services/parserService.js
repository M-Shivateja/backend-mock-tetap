const containsTelugu = (text) => /[\u0C00-\u0C7F]/.test(text);

const isHeaderOrFooter = (line) => {
  const normalized = line.toUpperCase();
  return (
    normalized.includes("TET_JULY") ||
    normalized.includes("SOCIAL_EM") ||
    normalized.includes("SESSION-2") ||
    normalized.includes("AFTERNOON") ||
    normalized.includes("18.10.2024")
  );
};

const getOptionNum = (line) => {
  // Matches options starting with 1., 2., 3., 4., I., II., III., IV. or Telugu numbers, with or without dots
  const match = line.match(/^([1-4I]|\u0C67|\u0C68|\u0C69|\u0C6A)\s*\.?\s*(.*)$/);
  if (!match) return null;

  const numStr = match[1];
  let num;
  if (numStr === "I") num = 1;
  else if (numStr === "౧") num = 1;
  else if (numStr === "౨") num = 2;
  else if (numStr === "౩") num = 3;
  else if (numStr === "౪") num = 4;
  else num = parseInt(numStr, 10);

  return { num, text: match[2].trim() };
};

const isQuestionStart = (line, num) => {
  const directRegex = new RegExp("^" + num + "\\s*\\.\\s*(.*)$");
  const spaceRegex = new RegExp("^" + num + "\\s+(.*)$");
  
  if (directRegex.test(line) || spaceRegex.test(line)) {
    // For questions 1, 2, 3, 4, prevent matching Telugu options of the previous question
    if (num < 5 && containsTelugu(line)) {
      return false;
    }
    return true;
  }

  // Handle specific misread for Q5
  if (num === 5) {
    if (line.startsWith("ర్‌.") || line.startsWith("ర.") || line.startsWith("ర్‌ ")) {
      return true;
    }
  }

  return false;
};

const parseQuestions = (text) => {
  const rawLines = text.split("\n");
  const lines = rawLines
    .map((l) => l.trim())
    .filter((l) => l && !isHeaderOrFooter(l));

  const questions = [];
  let i = 0;
  let questionNo = 1;

  while (i < lines.length) {
    // 1. Find the start of current question
    let foundStart = false;
    while (i < lines.length) {
      if (isQuestionStart(lines[i], questionNo)) {
        foundStart = true;
        break;
      }
      i++;
    }

    if (!foundStart) {
      break;
    }

    // Capture first line of the question
    const startLine = lines[i];
    let firstLineText = "";
    const directMatch = startLine.match(new RegExp("^" + questionNo + "\\s*\\.\\s*(.*)$"));
    const spaceMatch = startLine.match(new RegExp("^" + questionNo + "\\s+(.*)$"));
    
    if (directMatch) {
      firstLineText = directMatch[1];
    } else if (spaceMatch) {
      firstLineText = spaceMatch[1];
    } else if (questionNo === 5) {
      const match = startLine.match(/^(ర్‌|ర)\s*\.\s*(.*)$/);
      firstLineText = match ? match[2] : startLine;
    } else {
      const match = startLine.match(/^(\d+|ర్‌|ల్‌)\s*\.?\s*(.*)$/);
      firstLineText = match ? match[2] : startLine;
    }

    let englishQuestionLines = [];
    let teluguQuestionLines = [];

    if (containsTelugu(firstLineText)) {
      teluguQuestionLines.push(firstLineText);
    } else {
      englishQuestionLines.push(firstLineText);
    }

    i++; // move past start line

    // 2. Scan until English Option 1 or Telugu Option 1
    while (i < lines.length) {
      const currentLine = lines[i];
      if (questionNo >= 4 && isQuestionStart(currentLine, questionNo + 1)) {
        break;
      }

      const opt = getOptionNum(currentLine);
      if (opt && opt.num === 1) {
        break;
      }

      if (containsTelugu(currentLine)) {
        teluguQuestionLines.push(currentLine);
      } else {
        englishQuestionLines.push(currentLine);
      }
      i++;
    }

    // 3. Scan English Options
    const englishOptions = ["", "", "", ""];
    let englishOptsFound = 0;
    while (i < lines.length && englishOptsFound < 4) {
      const currentLine = lines[i];
      if (questionNo >= 4 && isQuestionStart(currentLine, questionNo + 1)) {
        break;
      }

      const opt = getOptionNum(currentLine);
      if (opt && opt.num >= 1 && opt.num <= 4 && !containsTelugu(currentLine)) {
        englishOptions[opt.num - 1] = opt.text;
        englishOptsFound++;
        i++;
      } else {
        // If we hit Telugu early, we can stop English options collection
        if (containsTelugu(currentLine)) {
          break;
        }
        i++;
      }
    }

    // 4. Scan Telugu Question text (until Telugu Option 1 or Next Question)
    while (i < lines.length) {
      const currentLine = lines[i];
      if (questionNo >= 4 && isQuestionStart(currentLine, questionNo + 1)) {
        break;
      }

      const opt = getOptionNum(currentLine);
      if (opt && opt.num === 1 && containsTelugu(currentLine)) {
        break;
      }

      if (containsTelugu(currentLine) || currentLine.length > 5) {
        teluguQuestionLines.push(currentLine);
      }
      i++;
    }

    // 5. Scan Telugu Options
    const teluguOptions = ["", "", "", ""];
    let teluguOptsFound = 0;
    while (i < lines.length && teluguOptsFound < 4) {
      const currentLine = lines[i];
      if (questionNo >= 4 && isQuestionStart(currentLine, questionNo + 1)) {
        break;
      }

      const opt = getOptionNum(currentLine);
      if (opt && opt.num >= 1 && opt.num <= 4 && containsTelugu(currentLine)) {
        teluguOptions[opt.num - 1] = opt.text;
        teluguOptsFound++;
        i++;
      } else {
        i++;
      }
    }

    // Assemble question
    const questionEn = englishQuestionLines.join(" ").trim();
    const questionTe = teluguQuestionLines.join(" ").trim();

    // Fallback logic for combined or missing options
    const finalTeluguOptions = [...teluguOptions];
    const hasTeluguOpts = teluguOptions.some((o) => o !== "");
    for (let o = 0; o < 4; o++) {
      if (!hasTeluguOpts) {
        finalTeluguOptions[o] = englishOptions[o] || `ఆప్షన్ ${o + 1}`;
      } else if (!finalTeluguOptions[o]) {
        finalTeluguOptions[o] = englishOptions[o] || `ఆప్షన్ ${o + 1}`;
      }
    }

    const finalEnglishOptions = [...englishOptions];
    for (let o = 0; o < 4; o++) {
      if (!finalEnglishOptions[o]) {
        finalEnglishOptions[o] = finalTeluguOptions[o] || `Option ${o + 1}`;
      }
    }

    const options = [];
    for (let o = 0; o < 4; o++) {
      options.push({
        en: finalEnglishOptions[o],
        te: finalTeluguOptions[o],
      });
    }

    questions.push({
      questionNo,
      questionEn: questionEn || questionTe || "Question Text",
      questionTe: questionTe || questionEn || "ప్రశ్న వివరణ",
      options,
      answer: 0,
    });

    questionNo++;
  }

  return questions;
};

module.exports = {
  parseQuestions,
};

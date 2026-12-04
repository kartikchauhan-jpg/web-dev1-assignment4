const quizData = [
  {
    question: "What keyword is used to declare a constant variable in JavaScript?",
    answer: "const"
  },
  {
    question: "Which method removes whitespace from both ends of a string?",
    answer: "trim"
  },
  {
    question: "What does DOM stand for?",
    answer: "document object model"
  },
  {
    question: "Which built-in method converts a string to lowercase letters?",
    answer: "tolowercase"
  },
  {
    question: "What symbol is used for strict equality comparison in JavaScript?",
    answer: "==="
  }
];

function startQuiz() {
  let score = 0;

  for (let i = 0; i < quizData.length; i++) {
    const currentQuestion = quizData[i];
    
    const userInput = prompt(`Question ${i + 1} of ${quizData.length}:\n${currentQuestion.question}`);

    if (userInput === null) {
      alert("Quiz cancelled.");
      return;
    }

    const formattedAnswer = userInput.toLowerCase().trim();

    if (formattedAnswer === currentQuestion.answer) {
      score++;
      alert("Correct! 🎉");
    } else {
      alert(`Incorrect. The correct answer was: "${currentQuestion.answer}".`);
    }
  }

  alert(`Quiz Complete!\nYour final score is ${score} out of ${quizData.length}.`);
  console.log(`Final Score: ${score}/${quizData.length}`);
}

startQuiz();

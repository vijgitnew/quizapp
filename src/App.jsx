import React, { useState } from "react";

const questions = [
  {
    question: "Which language is used for React?",
    options: ["Python", "JavaScript", "Java", "C++"],
    answer: "JavaScript"
  },
  {
    question: "React is developed by?",
    options: ["Google", "Microsoft", "Facebook", "Amazon"],
    answer: "Facebook"
  },
  {
    question: "Which hook is used for state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: "useState"
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;

    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

return (
  <div className="app-container">
    <h1>React Quiz App</h1>

    {showResult ? (
      <div>
        <h2 className="result">
          Your Score: {score} / {questions.length}
        </h2>
        <button className="restart-btn" onClick={restartQuiz}>
          Restart Quiz
        </button>
      </div>
    ) : (
      <div>
        <h2 className="question">
          {questions[currentQuestion].question}
        </h2>

        {questions[currentQuestion].options.map((option, index) => (
          <button
            key={index}
            className="option-btn"
            onClick={() => handleAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>
    )}
  </div>
);
}

export default App;
import React, { useState } from "react";
import "./QuizApp.css";

export default function QuizApp() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  const [questionInput, setQuestionInput] = useState("");
  const [optionsInput, setOptionsInput] = useState(["", "", "", ""]);
  const [answerInput, setAnswerInput] = useState("");
  const [error, setError] = useState("");

  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
      setQuizStarted(false);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setFinished(false);
    setQuizStarted(false);
  };

  const addQuestion = () => {
    if (!questionInput || optionsInput.some(opt => !opt) || !answerInput) {
      setError("Please fill all fields");
      return;
    }
    if (!optionsInput.includes(answerInput)) {
      setError("Correct answer must match one of the options");
      return;
    }

    setQuestions([
      ...questions,
      { question: questionInput, options: optionsInput, answer: answerInput }
    ]);

    setQuestionInput("");
    setOptionsInput(["", "", "", ""]);
    setAnswerInput("");
    setError("");
  };

  const removeQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const startQuiz = () => {
    if (questions.length > 0) {
      setQuizStarted(true);
      setCurrent(0);
      setScore(0);
      setFinished(false);
    }
  };

  return (
    <div className="quiz-container">
      <div className="quiz-box">
        <h1 className="title">Quiz App</h1>

        {!quizStarted ? (
          <div>
            {finished ? (
              <>
                <h2>Quiz Finished 🎉</h2>
                <p>Your Score: {score} / {questions.length}</p>
                <button className="btn" onClick={restartQuiz}>
                  Back to Settings
                </button>
              </>
            ) : (
              <>
                {error && <p className="error">{error}</p>}

                <input
                  type="text"
                  placeholder="Enter question"
                  value={questionInput}
                  onChange={(e) => setQuestionInput(e.target.value)}
                  className="input"
                />
                {optionsInput.map((opt, idx) => (
                  <input
                    key={idx}
                    type="text"
                    placeholder={`Option ${idx + 1}`}
                    value={opt}
                    onChange={(e) => {
                      const newOptions = [...optionsInput];
                      newOptions[idx] = e.target.value;
                      setOptionsInput(newOptions);
                    }}
                    className="input"
                  />
                ))}
                <input
                  type="text"
                  placeholder="Correct Answer"
                  value={answerInput}
                  onChange={(e) => setAnswerInput(e.target.value)}
                  className="input"
                />

                <button className="btn" onClick={addQuestion}>
                  Add Question
                </button>
                <button className="btn" onClick={startQuiz}>
                  Start Quiz
                </button>

                <div className="status">
                  {questions.length} question(s) added
                </div>

                {questions.length > 0 && (
                  <div className="added-questions">
                    <h3>Added Questions:</h3>
                    <ul>
                      {questions.map((q, idx) => (
                        <li key={idx} style={{ marginBottom: "8px" }}>
                          <strong>{idx + 1}. {q.question}</strong>
                          <ul>
                            {q.options.map((opt, oidx) => (
                              <li key={oidx}>
                                {opt}{opt === q.answer ? " ✅" : ""}
                              </li>
                            ))}
                          </ul>
                          <button
                            className="remove-btn"
                            onClick={() => removeQuestion(idx)}
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        ) : (
          <div>
            <h2>{questions[current].question}</h2>
            <div className="options">
              {questions[current].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(option)}
                  className="option-btn"
                >
                  {option}
                </button>
              ))}
            </div>
            <p className="progress">
              Question {current + 1} of {questions.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
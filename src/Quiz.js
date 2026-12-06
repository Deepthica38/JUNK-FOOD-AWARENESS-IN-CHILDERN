import React, { useState } from 'react';
import './Quiz.css';

export default function Quiz() {
  const questions = [
    {
      question: "Which of these is considered junk food?",
      options: ["Apple", "Carrots", "Potato Chips", "Broccoli"],
      answer: "Potato Chips"
    },
    {
      question: "Which drink is healthiest?",
      options: ["Soda", "Water", "Milkshake", "Energy drink"],
      answer: "Water"
    },
    {
      question: "Which snack has less sugar?",
      options: ["Candy", "Chips", "Fruit", "Ice cream"],
      answer: "Fruit"
    },
    {
      question: "What should you eat more of?",
      options: ["Fruits & Vegetables", "Fried Food", "Sweets", "Soft Drinks"],
      answer: "Fruits & Vegetables"
    },
    {
      question: "Which is a healthy breakfast?",
      options: ["Donuts", "Burger", "Salad", "French Fries"],
      answer: "Salad"
    }
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function handleAnswer(option) {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  }

  function restartQuiz() {
    setCurrent(0);
    setScore(0);
    setFinished(false);
  }

  return (
    <div className="quiz-container">
      <h1>Nutrition Knowledge Quiz</h1>
      {!finished ? (
        <div className="question-card">
          <h2>Question {current + 1} of {questions.length}</h2>
          <p className="question-text">{questions[current].question}</p>
          <div className="options">
            {questions[current].options.map(option => (
              <button key={option} onClick={() => handleAnswer(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="result">
          <h2>Quiz Finished!</h2>
          <p>Your score: {score} / {questions.length}</p>
          <button onClick={restartQuiz}>Try Again</button>
        </div>
      )}
    </div>
  );
}

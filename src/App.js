import React, { useState } from "react";
import "./index.css";
import cat from "./assets/cat.png";

const questions = [
  {
    title: "Какая компания разработала React JS?",
    variants: ["Facebook", "Google", "Twitter"],
    correct: 0,
  },
  {
    title:
      "Где правильно выведен компонент через рендер (представим, что компонент называется Test)",
    variants: ["<Test>", "<Test/>", "<test/>"],
    correct: 1,
  },
  {
    title: "Что такое React?",
    variants: ["MVC-фреймворк", "Back-end платформа", "JavaScript библиотека"],
    correct: 2,
  },
];


function Result({ correct, total, onRestart }) {
	const percentage = Math.round((correct / total) * 100);

	let grade, gradeText;
  if (percentage >= 80) {
    grade = "5";
  } else if (percentage >= 60) {
    grade = "4";
  } else if (percentage >= 50 || correct > 0) {
    grade = "3";
  } else {
    grade = "2";
  }

  return (
    <div className="result">
      <img className="result__img" src={cat} alt="Результат" />
      <h2 className="result__title">
        Вы верно ответили на {correct} из {total} вопросов
      </h2>
      <div className="stats">
        <div className="stat-item">
          <span className="stat-label">Процент правильных:</span>
          <span className="stat-value">{percentage}%</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Оценка:</span>
          <span className="stat-value grade-value">{grade}</span>
        </div>
      </div>
      <button className="result__btn" onClick={onRestart}>
        Попробовать снова
      </button>
    </div>
  );
}

function Test({ question, step, totalQuestions, onClickVariant }) {
  const percentage = Math.round((step / totalQuestions) * 100);

  return (
    <div className="test">
      <div className="test__progress">
        <div
          className="progress-inner"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <h1 className="test__question">{question.title}</h1>
      <ul>
        {question.variants.map((text, index) => (
          <li
            key={index}
            className="answer"
            onClick={() => onClickVariant(index)}
          >
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  const [step, setStep] = useState(0);
  const [correct, setCorrect] = useState(0);

  const question = questions[step];
  const totalQuestions = questions.length;

  const onClickVariant = (index) => {
    // Проверяем правильность ответа
    if (index === question.correct) {
      setCorrect(correct + 1);
    }

    // Переходим к следующему вопросу
    setStep(step + 1);
  };

  const onRestart = () => {
    setStep(0);
    setCorrect(0);
  };

  return (
    <div className="App">
      {step < totalQuestions ? (
        <Test
          question={question}
          step={step}
          totalQuestions={totalQuestions}
          onClickVariant={onClickVariant}
        />
      ) : (
        <Result
          correct={correct}
          total={totalQuestions}
          onRestart={onRestart}
        />
      )}
    </div>
  );
}

export default App;

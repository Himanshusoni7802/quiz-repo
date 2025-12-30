import React, { useEffect, useState } from "react";
import { data } from "../../data";
import TimerComp from "./TimerComp";

const QuizComp = () => {
  const [ind, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Move to next question
  function nextSlide() {
    setIndex((prev) => prev + 1);
    setSelectedOption("");
  }

  // Auto slide + finish quiz
  useEffect(() => {
    if (ind  === data.length) {
      setIsFinished(true);
      return;
    }

    const interval = setInterval(() => {
      nextSlide();
    }, 30000);

    return () => clearInterval(interval);
  }, [ind]);

  // Handle option select
  function handleChange(e) {
    const selected = e.target.value;

    setSelectedOption(selected);

    if (selected === data[ind].answer) {
      setScore((prev) => prev + 1);
    }
  }

  // Render result screen
  if (isFinished) {
    return (
      <div>
        <h1>Quiz Finished</h1>
        <h2>Your Score</h2>
        <p>
          {score} / {data.length}
        </p>
      </div>
    );
  }

  // Render quiz
  return (
    <div>
       <TimerComp timer={30000} index ={ind} />
      <h2>{data[ind]?.question}</h2>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {[
          data[ind]?.option_1,
          data[ind]?.option_2,
          data[ind]?.option_3,
          data[ind]?.option_4,
        ].map((option, i) => (
          <label key={i} style={{ display: "flex", gap: "10px" }}>
            <input
              type="radio"
              name="question"
              value={option}
              checked={selectedOption === option}
              onChange={handleChange}
            />
            <p>{option}</p>
          </label>
        ))}
      </div>
    </div>
  );
};

export default QuizComp;
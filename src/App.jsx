import { useState } from "react";
import Quiz from "./Quiz";
import "./App.css";

function App() {
  const [numQuestions, setNumQuestions] = useState(5);
  const [start, setStart] = useState(false);

  const handleStart = () => {
    if (numQuestions < 1 || numQuestions > 10) return;
    setStart(true);
  };

  return (
    <div className="app-container">
      {!start ? (
        <div className="card">
          <h1 className="title">Multiple choice Questions Quiz App</h1>

          <label className="label">Select number of questions (1–10):</label>
          <input
            type="number"
            min="1"
            max="10"
            value={numQuestions}
            onChange={(e) => setNumQuestions(e.target.value)}
            className="input-box"
          />

          <button className="btn" onClick={handleStart}>
            Start Quiz
          </button>
        </div>
      ) : (
        <Quiz amount={numQuestions} />
      )}
    </div>
  );
}

export default App;

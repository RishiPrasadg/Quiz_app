import { useEffect, useState } from "react";
import { fetchQuestions } from "./api";
import Result from "./Result";

function Quiz({ amount }) {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const load = async () => {
      const data = await fetchQuestions(amount);

      // Shuffle answers for each question
      const formatted = data.map((q) => {
        const options = [...q.incorrect_answers];
        const randIndex = Math.floor(Math.random() * 4);
        options.splice(randIndex, 0, q.correct_answer);

        return {
          question: q.question,
          correct: q.correct_answer,
          options,
        };
      });

      setQuestions(formatted);
    };

    load();
  }, [amount]);

  const handleAnswer = (selected) => {
    if (selected === questions[current].correct) {
      setScore(score + 1);
    }

    const next = current + 1;

    if (next < questions.length) {
      setCurrent(next);
    } else {
      setFinished(true);
    }
  };

  if (!questions.length) return <h2 className="loading">Loading...</h2>;

  if (finished) return <Result score={score} total={questions.length} />;

  return (
    <div className="quiz-card">
      <h2
        className="question"
        dangerouslySetInnerHTML={{ __html: questions[current].question }}
      />

      <div className="options">
        {questions[current].options.map((opt, idx) => (
          <button
            key={idx}
            className="option-btn"
            onClick={() => handleAnswer(opt)}
            dangerouslySetInnerHTML={{ __html: opt }}
          />
        ))}
      </div>

      <p className="progress">
        Question {current + 1} / {questions.length}
      </p>
    </div>
  );
}

export default Quiz;

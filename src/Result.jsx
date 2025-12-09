function Result({ score, total }) {
  return (
    <div className="card">
      <h1 className="title">Quiz Completed!</h1>
      <h2>Your Score: {score} / {total}</h2>

      <a href="/" className="btn">Restart Quiz</a>
    </div>
  );
}

export default Result;

import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ResultPage.css";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { player, opponent, result } = location.state || {};

  return (
    <div className="result-container">
      <h2>Result</h2>
      {player ? (
        <>
          <p>You chose: {player}</p>
          <p>Opponent chose: {opponent}</p>
          <h3>{result}</h3>
          <button onClick={() => navigate("/")}>Play Again</button>
        </>
      ) : (
        <>
          <p>No result available.</p>
          <button onClick={() => navigate("/")}>Go Back</button>
        </>
      )}
    </div>
  );
}

export default ResultPage;
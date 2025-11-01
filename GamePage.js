import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./GamePage.css";

function GamePage() {
  const [choice, setChoice] = useState("");
  const navigate = useNavigate();

  const options = ["rock", "paper", "scissors"];

  const playGame = (option) => {
    const opponent = options[Math.floor(Math.random() * 3)];
    const result =
      option === opponent
        ? "Draw"
        : (option === "rock" && opponent === "scissors") ||
          (option === "paper" && opponent === "rock") ||
          (option === "scissors" && opponent === "paper")
        ? "You Win!"
        : "You Lose!";

    // navigate to result page
    navigate("/result", { state: { player: option, opponent, result } });
  };

  return (
    <div className="game-container">
      <h1>Rock - Paper - Scissors</h1>
      <div className="choices">
        {options.map((opt) => (
          <button key={opt} onClick={() => playGame(opt)}>
            {opt.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}

export default GamePage;
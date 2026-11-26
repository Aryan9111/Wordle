export default function GameModal({
  gameStatus,
  solution,
  restartGame,
}) {
  if (gameStatus === "playing") return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-emoji">
          {gameStatus === "won" ? "🎉" : "🐾"}
        </div>

        <h2>
          {gameStatus === "won"
            ? "Amazing!"
            : "Game Over"}
        </h2>

        <p>
          {gameStatus === "won"
            ? `You found ${solution}!`
            : `The animal was ${solution}.`}
        </p>

        <div className="modal-animal">
          {solution}
        </div>

        <button
          className="restart-button"
          onClick={restartGame}
        >
          PLAY AGAIN ↻
        </button>
      </div>
    </div>
  );
}
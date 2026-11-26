export default function GameBoard({
  guesses,
  currentGuess,
  MAX_ATTEMPTS,
  WORD_LENGTH,
}) {
  return (
    <section className="game-board">
      {Array.from({ length: MAX_ATTEMPTS }, (_, rowIndex) => {
        const submittedGuess = guesses[rowIndex];
        const isCurrentRow = rowIndex === guesses.length;

        return (
          <div className="row" key={rowIndex}>
            {Array.from({ length: WORD_LENGTH }, (_, colIndex) => {
              let letter = "";
              let color = "";
              let isFilled = false;

              if (submittedGuess) {
                letter = submittedGuess.word[colIndex];
                color = submittedGuess.result[colIndex];
                isFilled = true;
              } else if (isCurrentRow) {
                letter = currentGuess[colIndex] || "";
                isFilled = !!letter;
              }

              return (
                <div
                  key={colIndex}
                  className={`tile ${color} ${
                    isFilled ? "filled" : ""
                  }`}
                >
                  {letter}
                </div>
              );
            })}
          </div>
        );
      })}
    </section>
  );
}
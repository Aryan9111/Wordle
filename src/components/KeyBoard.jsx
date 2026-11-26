export default function Keyboard({
  keyboardRows,
  keyboardColors,
  handleKey,
  gameStatus,
}) {
  return (
    <section className="keyboard">
      {keyboardRows.map((row, rowIndex) => (
        <div className="keyboard-row" key={rowIndex}>
          {row.split("").map((letter) => (
            <button
              key={letter}
              className={`key ${keyboardColors[letter] || ""}`}
              onClick={() => handleKey(letter)}
              disabled={gameStatus !== "playing"}
            >
              {letter}
            </button>
          ))}

          {rowIndex === 2 && (
            <>
              <button
                className="key special"
                onClick={() => handleKey("BACKSPACE")}
                disabled={gameStatus !== "playing"}
              >
                ⌫
              </button>

              <button
                className="key enter"
                onClick={() => handleKey("ENTER")}
                disabled={gameStatus !== "playing"}
              >
                ENTER
              </button>
            </>
          )}
        </div>
      ))}
    </section>
  );
}
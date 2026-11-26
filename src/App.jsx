import { useState, useEffect, useCallback } from "react";
import Background from "./components/Background";
import Keyboard from "./components/KeyBoard";
import GameBoard from "./components/GameBoard";
import GameModal from "./components/GameModal";
import { getRandomWord } from "./words";
import "./App.css";

const MAX_ATTEMPTS = 6;
const WORD_LENGTH = 5;

const keyboardRows = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM",
];

function checkGuess(guess, solution) {
  const result = Array(WORD_LENGTH).fill("red");
  const remaining = solution.split("");

  // First pass: mark correct letters green
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === solution[i]) {
      result[i] = "green";
      remaining[i] = null;
    }
  }

  // Second pass: mark misplaced letters gray
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === "green") continue;

    const index = remaining.indexOf(guess[i]);

    if (index !== -1) {
      result[i] = "gray";
      remaining[index] = null;
    }
  }

  // Remaining letters stay red
  return result;
}

function App() {
  const [solution, setSolution] = useState(getRandomWord);
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [gameStatus, setGameStatus] = useState("playing");
  const [keyboardColors, setKeyboardColors] = useState({});
  const [message, setMessage] = useState("");

  const restartGame = useCallback(() => {
    setSolution(getRandomWord());
    setGuesses([]);
    setCurrentGuess("");
    setGameStatus("playing");
    setKeyboardColors({});
    setMessage("");
  }, []);

  const submitGuess = useCallback(() => {
    if (gameStatus !== "playing") return;

    if (currentGuess.length !== WORD_LENGTH) {
      setMessage("Enter a 5-letter word!");
      return;
    }

    // The game accepts any five-letter word.
    // The target is always a valid animal word.
    const guess = currentGuess.toUpperCase();
    const result = checkGuess(guess, solution);

    const newGuesses = [
      ...guesses,
      { word: guess, result },
    ];

    setGuesses(newGuesses);
    setCurrentGuess("");
    setMessage("");

    // Update keyboard colors
    const newKeyboardColors = { ...keyboardColors };

    for (let i = 0; i < WORD_LENGTH; i++) {
      const letter = guess[i];
      const color = result[i];

      const priority = {
        red: 1,
        gray: 2,
        green: 3,
      };

      if (
        !newKeyboardColors[letter] ||
        priority[color] > priority[newKeyboardColors[letter]]
      ) {
        newKeyboardColors[letter] = color;
      }
    }

    setKeyboardColors(newKeyboardColors);

    // Win condition
    if (guess === solution) {
      setGameStatus("won");
      return;
    }

    // Loss condition
    if (newGuesses.length === MAX_ATTEMPTS) {
      setGameStatus("lost");
    }
  }, [
    currentGuess,
    guesses,
    solution,
    gameStatus,
    keyboardColors,
  ]);

  const handleKey = useCallback(
    (key) => {
      if (gameStatus !== "playing") return;

      if (key === "ENTER") {
        submitGuess();
        return;
      }

      if (key === "BACKSPACE") {
        setCurrentGuess((prev) => prev.slice(0, -1));
        setMessage("");
        return;
      }

      if (/^[A-Z]$/.test(key)) {
        if (currentGuess.length < WORD_LENGTH) {
          setCurrentGuess((prev) => prev + key);
          setMessage("");
        }
      }
    },
    [currentGuess, gameStatus, submitGuess]
  );

  // Physical keyboard support
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Enter") {
        handleKey("ENTER");
      } else if (event.key === "Backspace") {
        handleKey("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKey(event.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKey]);

  return (
    <>
      <Background />

      <main className="game-container">
        <header className="header">
          <div className="logo-icon">🐾</div>

          <h1>ANIMAL WORDLE</h1>

          <p className="subtitle">
            Discover the hidden animal
          </p>

          <div className="attempt-counter">
            <span>ATTEMPTS</span>
            <strong>
              {guesses.length}/{MAX_ATTEMPTS}
            </strong>
          </div>
        </header>

        <GameBoard
          guesses={guesses}
          currentGuess={currentGuess}
          MAX_ATTEMPTS={MAX_ATTEMPTS}
          WORD_LENGTH={WORD_LENGTH}
        />

        <div className="message-area">
          {message && <p className="message">{message}</p>}
        </div>

        <Keyboard
          keyboardRows={keyboardRows}
          keyboardColors={keyboardColors}
          handleKey={handleKey}
          gameStatus={gameStatus}
        />
      </main>

      <GameModal
        gameStatus={gameStatus}
        solution={solution}
        restartGame={restartGame}
      />
    </>
  );
}

export default App;
import { useState } from "react";

const SECRET = "SPEND";
const MAX_GUESSES = 5;

function getLetterStatuses(guess, secret) {
  const result = Array(5).fill("red");
  const secretArr = secret.split("");
  const guessArr = guess.split("");
  const secretUsed = Array(5).fill(false);
  const guessUsed = Array(5).fill(false);

  for (let i = 0; i < 5; i++) {
    if (guessArr[i] === secretArr[i]) {
      result[i] = "green";
      secretUsed[i] = true;
      guessUsed[i] = true;
    }
  }

  for (let i = 0; i < 5; i++) {
    if (guessUsed[i]) continue;
    for (let j = 0; j < 5; j++) {
      if (!secretUsed[j] && guessArr[i] === secretArr[j]) {
        result[i] = "yellow";
        secretUsed[j] = true;
        break;
      }
    }
  }

  return result;
}

const colorMap = {
  green: "#3B6D11",
  yellow: "#BA7517",
  red: "#A32D2D",
};

function Cell({ letter, status }) {
  const style = {
    width: 56,
    height: 56,
    border: "1px solid #ccc",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    fontWeight: "bold",
    textTransform: "uppercase",
    backgroundColor: status ? colorMap[status] : "white",
    color: status ? "white" : "black",
    margin: 1,
  };
  return <div style={style}>{letter}</div>;
}

function Row({ guess, secret }) {
  const statuses = guess ? getLetterStatuses(guess, secret) : Array(5).fill(null);
  return (
    <div style={{ display: "flex" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Cell key={i} letter={guess ? guess[i] : ""} status={statuses[i]} />
      ))}
    </div>
  );
}

export default function App() {
  const [guesses, setGuesses] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const gameWon = guesses.at(-1) === SECRET;
  const gameLost = !gameWon && guesses.length >= MAX_GUESSES;
  const gameOver = gameWon || gameLost;

  function handleSubmit() {
    const guess = input.toUpperCase().trim();
    if (guess.length !== 5) {
      setError("Guess must be 5 letters.");
      return;
    }
    setError("");
    setGuesses((prev) => [...prev, guess]);
    setInput("");
  }

  return (
    <div style={{ padding: 24, fontFamily: "sans-serif" }}>
      <div>
        {Array.from({ length: MAX_GUESSES }).map((_, i) => (
          <Row key={i} guess={guesses[i] ?? null} secret={SECRET} />
        ))}
      </div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!gameOver && (
        <div style={{ marginTop: 16 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            maxLength={5}
            placeholder="Your guess"
            style={{ fontSize: 18, padding: "4px 8px", marginRight: 8 }}
          />
          <button onClick={handleSubmit}>Submit</button>
        </div>
      )}
      {gameWon && <p style={{ fontSize: 20 }}>You've won!</p>}
      {gameLost && <p style={{ fontSize: 20 }}>You've lost!</p>}
    </div>
  );
}
import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  // Count words (ignores multiple spaces)
  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  // Count letters (ignores spaces)
  const letterCount = text.replace(/\s/g, "").length;

  // Function to clear text
  const handleClear = () => {
    setText("");
  };

  return (
    <div className="app">
      <h1 className="title">Word & Letter Counter</h1>

      <textarea
        placeholder="Type or paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows="8"
        cols="50"
      />

      <div className="results">
        <p><strong>Words:</strong> {wordCount}</p>
        <p><strong>Letters:</strong> {letterCount}</p>
      </div>

      <button className="clear-btn" onClick={handleClear}>
        Clear Text
      </button>
    </div>
  );
}

export default App;

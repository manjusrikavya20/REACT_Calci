
import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setDisplay("");
      setResult("");
    } 
    else if (value === "DEL") {
      setDisplay(display.slice(0, -1));
      setResult("");
    } 
    else if (value === "=") {
      try {
        if (!display || !/^[0-9+\-*/.% ]+$/.test(display)) {
          setResult("Error");
          return;
        }

        const answer = Function(
          '"use strict"; return (' + display + ')'
        )();

        setResult(
          Number.isFinite(answer) ? String(answer) : "Error"
        );
      } catch {
        setResult("Error");
      }
    } 
    else {
      setDisplay(display + value);
      setResult("");
    }
  };

  const buttons = [
    "C", "DEL", "%", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "00", "0", ".", "="
  ];

  return (
    <div className="container">
      <div className="calculator">
        <h2>Simple Calculator</h2>

        <div className="display">
          <div className="expression">
            {display || "0"}
          </div>
          <div className="answer">
            {result}
          </div>
        </div>

        <div className="buttons">
          {buttons.map((button) => (
            <button
              key={button}
              onClick={() => handleClick(button)}
              className={
                button === "="
                  ? "equal"
                  : ["+", "-", "*", "/", "%"].includes(button)
                  ? "operator"
                  : ["C", "DEL"].includes(button)
                  ? "clear"
                  : ""
              }
            >
              {button}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;

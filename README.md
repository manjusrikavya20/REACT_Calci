# Ex04 Simple Calculator - React Project
## Date: 01-12-2026
## Name : MANJUSRI KAVYA R
## Reg No : 212224040186

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

app.jsx
```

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

```

app.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #101827, #172c46);
}

.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.calculator {
  width: 340px;
  padding: 28px;
  background: #1e293b;
  border-radius: 20px;
  border: 1px solid #334155;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
}

h2 {
  text-align: center;
  margin-bottom: 22px;
  color: #38bdf8;
  letter-spacing: 1px;
}

.display {
  width: 100%;
  min-height: 105px;
  margin-bottom: 20px;
  padding: 15px;
  border: 1px solid #334155;
  border-radius: 12px;
  background: #0f172a;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: right;
  overflow: hidden;
  word-break: break-all;
}

.expression {
  font-size: 18px;
  color: #94a3b8;
}

.answer {
  font-size: 32px;
  font-weight: bold;
  color: #38bdf8;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  height: 55px;
  border: none;
  border-radius: 10px;
  background: #334155;
  color: #f8fafc;
  font-size: 20px;
  cursor: pointer;
  transition: 0.2s;
}

button:hover {
  background: #475569;
  transform: translateY(-2px);
}

.operator {
  background: #164e63;
  color: #67e8f9;
  font-weight: bold;
}

.clear {
  background: #9f1239;
  color: white;
}

.equal {
  background: #0284c7;
  color: white;
  font-weight: bold;
}

.equal:hover {
  background: #0369a1;
}

```

## OUTPUT

![alt text](screenshot/simplecalci.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
import { useState } from "react";
import "./static/App.css";

function App() {
  const [operator, setOperator] = useState("");
  const [result, setResult] = useState("");
  const [Output, setOutput] = useState("0");

  const isOperator = (value) => {
    return (
      value === "+" ||
      value === "-" ||
      value === "/" ||
      value === "x" ||
      value === "%"
    );
  };

  const handleClick = (event) => {
    const value = event.currentTarget.value;

    if (value === "AC") {
      setResult("");
      setOutput("0");
      setOperator("");
      return;
    }
    if (value === "del") {
      const newResult = result.slice(0, -1);

      setResult(newResult);
      setOutput(newResult || "0");
      return;
    }
    if (value === "=") {
      calculation();
      return;
    }

    if (isOperator(value)) {
      if (result === "") {
        return;
      }
      const lastCharacter = result[result.length - 1];

      if (isOperator(lastCharacter)) {
        const newResult = result.slice(0, -1) + value;

        setResult(newResult);
        setOutput(newResult);
        setOperator(value);
        return;
      }
      const newResult = result + value;

      setResult(newResult);
      setOutput(newResult);
      setOperator(value);
      return;
    }
    const newResult = result + value;

    setResult(newResult);
    setOutput(newResult);
  };

  const calculation = () => {
    if (result === "") {
      return;
    }
    if (isOperator(result[result.length - 1])) {
      return;
    }

    const numbers = result.split(/[+\-x/%]/);
    const operators = result.match(/[+\-x/%]/g);
    let answer = Number(numbers[0]);

    for (let i = 0; i < operators.length; i++) {
      const currentOperator = operators[i];
      const nextNumber = Number(numbers[i + 1]);

      if (currentOperator === "+") {
        answer = answer + nextNumber;
      } 
      else if (currentOperator === "-") {
        answer = answer - nextNumber;
      } 
      else if (currentOperator === "x") {
        answer = answer * nextNumber;
      } 
      else if (currentOperator === "/") {
        answer = answer / nextNumber;
      } 
      else if (currentOperator === "%") {
        answer = answer % nextNumber;
      }
    }
    setOutput(answer);
    setResult(String(answer));
    setOperator("");
  };

  return (
    <div className="min-h-screen from-slate-950 via-slate-900 to-black flex items-center justify-center p-4 pt-0">
      <div className="w-full max-w-sm sm:max-w-md">
        <div className="calculator bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-3xl shadow-2xl p-4 sm:p-4">
          <div className="display-container bg-slate-950 border border-slate-700 rounded-2xl p-4 sm:p-5 mb-5 shadow-inner">
            <div className="display text-right text-white text-3xl sm:text-4xl font-semibold min-w-0 overflow-x-auto overflow-y-hidden whitespace-nowrap">
              {Output}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 sm:gap-2">
            <button value="AC" onClick={handleClick} className="special">AC</button>
            <button value="del" onClick={handleClick} className="special">⌫</button>
            <button value="%" onClick={handleClick} className="operator">%</button>
            <button value="/" onClick={handleClick} className="operator">÷</button>
            <button value="1" onClick={handleClick}>1</button>
            <button value="2" onClick={handleClick}>2</button>
            <button value="3" onClick={handleClick}>3</button>
            <button value="+" onClick={handleClick} className="operator">+</button>
            <button value="4" onClick={handleClick}>4</button>
            <button value="5" onClick={handleClick}>5</button>
            <button value="6" onClick={handleClick}>6</button>
            <button value="-" onClick={handleClick} className="operator">-</button>
            <button value="7" onClick={handleClick}>7</button>
            <button value="8" onClick={handleClick}>8</button>
            <button value="9" onClick={handleClick}>9</button>
            <button value="x" onClick={handleClick} className="operator">x</button>
            <button value="." onClick={handleClick}>.</button>
            <button value="0" onClick={handleClick}>0</button>
            <button value="=" onClick={handleClick} className="equals col-span-2">=</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
import { useState } from "react";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    if (count === 0) {
      return;
    }
    setCount(count - 1);
  }
  function resetAll() {
    setCount(0);
   
  }

  return (
    <>
    <div className="outer-container">
      <h1>{count}</h1>
      <div className="main-container">
        <button onClick={increment}> +</button>
        <button className="Resetbtn" onClick={resetAll}>
          {" "}
          Reset{" "}
        </button>
        <button onClick={decrement}> -</button>
      </div>
      </div>
    </>
  );
}

export default App;

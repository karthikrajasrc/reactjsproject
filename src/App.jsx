import { useState } from "react"


const App = () => {

  const [counter, setCounter] = useState({ count: 0, history: [] });

  const handleIncrease = () => {
    setCounter({ count: counter.count + 1, history: [...counter.history, "I"] });
  }

  const handleDecrease = () => {
    setCounter({
      count: counter.count - 1, history: [...counter.history, "D"]
    });
  }


  return (
    <div>
      <h1>Count: {counter.count} </h1>
      <h2>History: {(counter.history.join(" "))} </h2>
      <button onClick={handleIncrease}>Increase</button> &nbsp;
      <button onClick={handleDecrease}>Decrease</button>
    </div>
  )
}

export default App

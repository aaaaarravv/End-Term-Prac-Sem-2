import { useState } from 'react'
import './App.css'

// Question - create a counter app with the following features:
// 1) Increament 
// 2) Decrement 
// 3) Reset 
// Display the updated count on screen

function App() {
  const [count, setCount] = useState(0)

  function Increment() {
    setCount(count + 1)
  }

  function Decrement() {
    setCount(count - 1)
  }

  function Reset() {
    setCount(0)
  }

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={Increment}>+</button>
      <button onClick={Decrement}>-</button>
      <button onClick={Reset}>Reset</button>
    </div>
  )
}

export default App;
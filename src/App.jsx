import { useState } from 'react'
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  
  function increment(){
     setCount(count +1)
    console.log(count)
  }

  function decrement(){
    if(count === 0 ){
      return
    }
     setCount(count - 1)
    console.log(count)
  
  }
  function resetAll(){
    setCount(0)
  }

  return (
    <>
    <h1>{count}</h1>
    <div className='main-container'>
    <button onClick={increment}> click to increase</button>
    <button onClick={decrement}> click to decrease</button>
    <button onClick={resetAll}> click to reset </button>
    </div>
    </>
  )
}

export default App

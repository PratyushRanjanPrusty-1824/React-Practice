import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(10)
  function increaseNum() { setNum(num + 1) }
  function decreaseNum() { setNum(num - 1) }
  function jumpBy5Num() { setNum(num + 5) }
  function multiplyBy5Num() { setNum(num * 5) }
  function startfromNumZero() { setNum(num * 0) }
  function divideBy5Num() { setNum(num / 5) }


  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaseNum}>increase</button>
      <button onClick={decreaseNum}>decrease</button>
      <button onClick={divideBy5Num}>divide by 5</button>
      <br></br>
      <button onClick={jumpBy5Num}>Jump by 5</button>
      <button onClick={multiplyBy5Num}>multiply by 5</button>
      <button onClick={startfromNumZero}>start from 0</button>
    </div>
  )
}

export default App

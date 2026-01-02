import React, { useEffect, useState } from 'react'

import './App.css'

const App = () => {

  const [num1, setNum1] = useState(1)
  const [num2, setNum2] = useState(100)

  function num1Changing() {
    console.log('num1 is changing.')
  }
  
  function num2Changing() {
    console.log('num2 is changing.')
  }
  useEffect(function () {
    console.log('use effect is running...');
    num1Changing();
    num2Changing();
  }, [num1, num2])

  return (
    <div>
      <h1>Value of num1 is {num1}</h1>
      <h1>Value of num2 is {num2}</h1>
      <button onMouseEnter={() => {
        setNum1(num1 + 1)
      }}
        onMouseLeave={() => {
          setNum2(num2 + 100)
        }}>Click</button>
    </div>
  )
}

export default App

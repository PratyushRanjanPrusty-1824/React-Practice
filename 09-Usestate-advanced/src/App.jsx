import React, { useState } from "react";

const App = () => {
  const [num, setNum] = useState(10)
  // const [num, setNum] = useState({users: 'Sarthak', age:20})

  // const btnClicked = () => {
  //   setNum(20)
  //   console.log(num); // it will shows 10 only, due to its async properties.
  // }



  const btnClicked1 = () => {
    // const newNum = {...num};
    // newNum.users ='Aman'
    // newNum.age = 29

    setNum(prev => ({ ...prev, age: 50 }))
    // setNum(newNum)
  }

  const btnClicked2 = () => {
    // setNum(num + 1)
    // setNum(num + 1)
    // setNum(num + 1) // This 3 setNum fn will do num+1 only , not +3.

    //⭐to do this, better way is
    setNum(prev => (prev + 1))
    setNum(prev => (prev + 1))
    setNum(prev => (prev + 1))
  }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnClicked2} >Click</button>
    </div>
  )
}

export default App
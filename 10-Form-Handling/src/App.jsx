import React from "react";

const App = () => {

  const submitHandler = (e) => {
    e.preventDefault() // we are restricting the form from getting reload.
  }

  return (
    <div>
      <form onSubmit={(e) => {submitHandler(e)}}>
        <input type="text" placeholder="Enter Your Name"></input>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
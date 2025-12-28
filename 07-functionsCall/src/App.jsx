import React from 'react'

const App = () => {
  // function btnClicked() {
  //   console.log("Button is clicked.")
  // }
  // // we can also write the code inside the element.
  // function inputChanging(val) {
  //   console.log(val) //Will get the value of each character typed in name input.
  // }

  const pageScrolling = () => {
    console.log('Page Scrolling')
  }
  return (
    // <div>
    //   <h1>
    //     Hello Guys, Pratyush

    //     <button onMouseEnter={function () {
    //       console.log('Mouse Entered.')
    //     }} onClick={btnClicked}>Change User</button>
    //     <button onDoubleClick={() => {
    //       console.log("Double clicked done.")
    //     }} onClick={btnClicked}>Explore this</button>

    //     <input onChange={function (elem) {
    //       inputChanging(elem.target.value)
    //     }} type='text' placeholder='Enter Name'></input>
    //   </h1>
    // </div>
    <div onScroll={pageScrolling}>
      <div className='Page1'></div>
      <div className='Page2'></div>
      <div className='Page3'></div>
    </div >
  )
}

export default App








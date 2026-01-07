import React, { useState } from 'react'
import Navbar from './components/Navbar'

const App = () => {

  const [theme, setTheme] = useState('light')
  
  return (
    <div>
      <Navbar theme={theme}>
        <h2>This is Nabar 1</h2>  {/* This is are the Children as props.*/}
        <h2>This is Nabar 2</h2>
      </Navbar>
    </div>
  )
}

export default App

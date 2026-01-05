import React from "react"
import { Route, Routes } from "react-router"
import Home from "./pages/About"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Navbar from "./components/navbar"

const App = () => {
  return (
    <div>
      <Navbar />
      <div>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </div>
    </div>
  )
}

export default App

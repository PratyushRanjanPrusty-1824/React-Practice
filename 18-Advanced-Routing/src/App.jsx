import React from "react"
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route, Routes } from "react-router"
import Home from "./Pages/Home"
import Contact from "./Pages/Contact"
import About from "./Pages/About"
import Product from "./Pages/Product"
import NotFound from "./Pages/NotFound"
import Men from "./Pages/Men"
import Women from "./Pages/Women"
import Kids from "./Pages/Kids"
import Courses from "./Pages/Courses"
import CourseDetails from "./Pages/CourseDetails"
import Navbar2 from "./components/Navbar2"


const App = () => {

  return (
    <div className="h-screen bg-black text-white">
      <Navbar />
      <Navbar2 />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/courses' element={<Courses />} />

        <Route path='/courses/:id' element={<CourseDetails />} />  {/*This is for the Dynamic Routing we use ':id'  */}

        {/* Nested Route */}
        <Route path='/product' element={<Product />}>
          <Route path='men' element={<Men />} />   {/*⭐Do not put '/' here.*/}
          <Route path='women' element={<Women />} />
          <Route path='kids' element={<Kids />} />
        </Route>


        <Route path='*' element={<NotFound />} />  {/*This is for error page, if any invalid url is typed.*/}
      </Routes>
      <Footer />
    </div>
  )
}

export default App

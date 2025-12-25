import React  from "react"; 
import Card from "./components/cards";
const App = () => {
  return (
    <div className="parent">
      <Card user="Ranjan" age={22} img="https://images.unsplash.com/photo-1766169776580-719773aee8a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1Mnx8fGVufDB8fHx8fA%3D%3D"/>
      <Card user="Pratyush" age={21} img="https://plus.unsplash.com/premium_photo-1764546983177-c2342bef9ebf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMDF8fHxlbnwwfHx8fHw%3D"/>
      <Card user="Aditya" age={26} img="https://images.unsplash.com/photo-1766246139588-7a97d710c7f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxM3x8fGVufDB8fHx8fA%3D%3D"/>
    </div>
  )
}

export default App

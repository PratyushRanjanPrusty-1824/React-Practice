import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {

  const [data, setData] = useState([])

  //1. 🛑 Without Axois. 
  // const getData = async () => {
  //   const response = await fetch('https://jsonplaceholder.typicode.com/users')

  //   const data = await response.json()
  //   console.log(data)
  // }

  //2. ⭐Axois helps in maintaining API waiting time smoothly and optimized.
  // const getData = async () => {
  // const response = await axios.get('https://jsonplaceholder.typicode.com/users')
  // console.log(response)

  //3. 
  const getData = async () => {
    const response = await axios.get('httbps://picsum.photos.v2/list')
    setData(response.data)
  }
  return (
    <div>
      <button onClick={getData}>Get Data</button>
      <div>
        {data.map(function (elem, idx) {
          return <h3>hello {idx}</h3>
        })}
      </div>
    </div>
  )
}

export default App

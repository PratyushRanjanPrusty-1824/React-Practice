import React from 'react'

const App = () => {

  localStorage.setItem('user','Pratyush'); // key-> user, value-> Pratyush
  const user = localStorage.getItem('user') // we have to only give the key and it will give the value
  console.log(user);

  localStorage.removeItem('user') // this will only rmove the particular key.

  const Mallick = {
    username: 'Pratyush',
    age:21,
    city:'Titilagarh'
  }
  localStorage.setItem('Mallick', JSON.stringify(Mallick)) // As local storage stores string and not object , so we have to convert the object types to string types, to store in the localStorage.
  const Mallick1 = JSON.parse(localStorage.getItem('Mallick'))
  console.log(Mallick1)
  return (
    <h1>App</h1>
  )
}

export default App

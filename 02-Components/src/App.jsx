import React from 'react';
import Card from './components./card';

const App = () => {
  return (
    <div>
      <div className='card'>
        <h1>Pratyush Prusty</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, labore.
        </p>
      </div>
      {Card()}
    </div>
  )
}

export default App;
import React from 'react'
import Card from './components/card'
import Navbar from './components/navbar'

const App = () => {
    return (
        <div>
            <div class='card'>
                <Card />
                <Card />
            </div>
            <Navbar />
            <Navbar />
        </div>
    )
}

export default App
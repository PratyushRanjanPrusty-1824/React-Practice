import React from 'react'
import { Link } from 'react-router'

const navbar = () => {
    return (
        <div className='nav'>
            <h3>Pratyush</h3>
            <div> 
                {/* ⭐⭐⭐ We are Using Link instead of a-tag, becoz in a-tag the page get reload, but not in Link.*/}
                <Link to='/' >Home</Link>
                <Link to='/about' >About</Link>
                <Link to='/contact' >Contact</Link>
            </div>
        </div>
    )
}

export default navbar
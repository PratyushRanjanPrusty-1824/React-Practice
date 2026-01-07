import React from 'react'
import Nav2 from './Nav2'

const Navbar = (props) => {   {/* const Navbar = ({children, theme})⭐⭐⭐  ==> this is object desturcturing , as "props" is an object, so by using '{}' and writing children, theme inside the '{}' without using the  */} 
    return(
        <div className='nav'>
            <h1>Pratyush</h1>
            {props.children[0]}
            {props.children[1]}
            <Nav2  theme={props.theme} />
        </div>
    )
}

export default Navbar
import React, { useContext } from 'react'
import Nav2 from'./Nav2'
import { PostDataContext } from '../context/PostDataContext'

const Navbar = () => {

    const [theme] = useContext(PostDataContext)

    return(
        <div className={theme}>
            <h2>Pratyush</h2>
            <Nav2  />
        </div>
    )
}

export default Navbar
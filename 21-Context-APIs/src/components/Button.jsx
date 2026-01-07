import React, { useContext } from 'react'
import { PostDataContext } from '../context/PostDataContext'

const Button = () => {

    const [theme, setTheme] = useContext(PostDataContext)

    const changeTheme = () => {
        setTheme('dark')
    }

    return (
        <div>
            <button onChange={changeTheme}>Change Theme {theme}</button>
        </div>
    )
}

export default Button
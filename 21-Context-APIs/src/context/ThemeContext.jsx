import { useState } from "react"
import { PostDataContext } from "./PostDataContext"

const ThemeContext = (props) => {

    const [theme, setTheme] = useState('light')

    return (
        <div>
            <PostDataContext.Provider value={[theme, setTheme]}>
                {props.children}
            </PostDataContext.Provider>
        </div>
    )
}

export default ThemeContext
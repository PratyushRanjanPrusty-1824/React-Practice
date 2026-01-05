import React from 'react'

const Navbar = (props) => {

    function changeTheme () {
      props.setTheme('light')  
    }

    //⭐⭐⭐ here the data has been followed from child to parent. We lnow that the data is flow only from parent to child , but according to this process we can reverse the direction as well.  

    return (
        <div>
            <button onClick={changeTheme}>Change Theme</button>
        </div>
    )
}

export default Navbar
import React from "react";
import 'remixicon/fonts/remixicon.css'
import RightCard from "./RightCard";

const Rightcontent = (props) => {

    return (
        <div  id="right" className="h-full flex flex-nowrap overflow-x-auto gap-10 w-2/3 p-6 ">
            {props.users.map(function(elem, idx){
                return <RightCard color={elem.color} key={idx} id={idx} img={elem.img} tag={elem.tag}  />
            })}
        </div>
    )
}

export default Rightcontent
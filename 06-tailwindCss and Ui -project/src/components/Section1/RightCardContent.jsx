import React from "react";

const RightCardContent = (props) => {
    return (
        <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
            <h2 className="bg-white  text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center">{props.id+1}</h2>
            <p className="text-shadow-2xs text-xl mt-auto leading-relaxed text-white mb-14">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequuntur dolorem inventore incidunt eum, cumque repellat.</p>
            <div className="flex  justify-between">
                <button style={{backgroundColor:props.color}} className=" text-white font-medium px-8 py-2 rounded-full">{props.tag}</button>
                <button className=" text-white font-medium px-4 py-3 rounded-full" ><i className="ri-arrow-right-line"></i></button>
            </div>
        </div>
    )
}

export default RightCardContent
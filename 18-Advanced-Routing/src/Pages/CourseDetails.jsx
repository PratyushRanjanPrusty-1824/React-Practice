import React from "react";
import { useParams } from "react-router";

const CourseDetails = () => {
    const params = useParams() // whatever url we are giving, that name is going to be print using  => 'params.id' .
        return(
        <div>
            <h1>{params.id} Courses details Page</h1>
        </div>
    )
}

export default CourseDetails
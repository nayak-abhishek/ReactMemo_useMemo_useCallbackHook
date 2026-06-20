import React from "react";

interface PostProps {
    name: string;
    age: number;
}

interface ValueProps {

    value: PostProps;
}

const Post = React.memo((obj : ValueProps)=>{
    
   console.log("Post render");
    return(
        <>
        <h1>Your name is {obj.value.name} and age is {obj.value.age}</h1>
        </>
    )
})

export default Post;
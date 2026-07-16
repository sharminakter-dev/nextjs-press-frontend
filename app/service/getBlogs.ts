import { cacheLife, revalidateTag } from "next/cache";

export const getBlogs = async ()=>{


    const getPosts = await fetch("https://jsonplaceholder.typicode.com/posts");

    const submitPosts = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        cache: "no-cache",
        next:{
            revalidate: 60 * 60 * 24, //1day
            tags: ["posts"]
        }
    })

    const postData = await getPosts.json();

    console.log(postData)

     return postData
}

const renewBlogCache = () =>{
    // revalidateTag("posts","max" )
    revalidateTag("posts",{
        expire: 60 * 60 * 24 * 7 //7days
    } )
}
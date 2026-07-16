"use client"

const DislikeButton = ({blogSlug} : {blogSlug : string}) => {
  return (
    <button onClick={()=>{
        console.log("Dislike Button Clicked For blog")
    }}>Dislike {blogSlug} </button>
  )
}

export default DislikeButton